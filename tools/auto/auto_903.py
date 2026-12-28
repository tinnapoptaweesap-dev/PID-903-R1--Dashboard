#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
auto_903.py — อัปเดต data.js ของ PID-903(R1) จากใบรายงานประจำวันใน Google Drive (รันโดย GitHub Actions)

ทำเองได้ : อ่านตารางผลงานสะสม (เข็ม, PVC, AC, ST, HDPE, ท่อปลอก, Support) ตรวจว่ายอดต่อเนื่อง
           เพิ่มบันทึกรายวัน อัปเดต PID903_PIPES / PID903_ASOF และนับปูกระเบื้อง/คอนกรีตทางเข้า-ออกหลังสิ้นเดือน
           ไม่แตะแผนผัง (PID903_STA_SEGMENTS / PID903_STA_ASOF) และไม่แตะ index.html
หยุดและเปิด Issue : งานชนิดใหม่ที่ต้องจับคู่กับ BOQ, ยอดสะสมไม่ต่อเนื่อง, อ่าน PDF ไม่ได้, รายงานวันเดียวกันซ้ำ
แจ้งเตือน (ไม่หยุด) : ถึงรอบรายงานประจำเดือนแล้วแต่ยังไม่ได้ใส่

ใช้งาน
  python3 tools/auto/auto_903.py                       # โหมด Actions (ใช้ secret GDRIVE_SA_KEY)
  python3 tools/auto/auto_903.py --local-dir DIR       # ทดสอบกับ PDF ในเครื่อง
"""
import argparse, datetime, json, os, re, sys, tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from auto_common import (NeedsHuman, open_drive, page1_words, rows, join, find_word, num,
                         open_issue, step_summary, set_output, ISSUE_FOOTER)

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CFG = json.load(open(os.path.join(os.path.dirname(__file__), "config_903.json"), encoding="utf-8"))
TH_MON = ["", "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."]
MON_IDX = {m: i for i, m in enumerate(TH_MON) if m}

# แถวตารางผลงานสะสมด้านขวาของใบรายงาน → คีย์
TABLE_ROWS = [
    (r"เข็ม.*600", "pile600"), (r"เข็ม.*700", "pile700"),
    (r"300\s*PVC", "PVC"), (r"300\s*AC", "AC"), (r"^300\s*ST", "ST"),
    (r"315\s*HDPE", "HDPE"), (r"^600\s*ST", "ST600"),
    (r"ผลิต.*Support", "supMade"), (r"ติดตั้ง\s*Support", "supInst"),
]
PIPE_KEYS = ["PVC", "AC", "ST", "HDPE"]


def th_date(d, m, y):
    return f"{d} {TH_MON[m]} {y}"


def parse_th_date(s):
    m = re.match(r"(\d{1,2}) (\S+) (\d{4})", s)
    return (int(m.group(3)), MON_IDX[m.group(2)], int(m.group(1)))


# ----------------------------------------------------------- parse a report
def fmt_sta(a, b=None):
    a = re.sub(r"\s", "", a)
    if b:
        return f"STA.{a}–{re.sub(r'\s', '', b)}"
    return f"STA.{a}"


STA_RX = re.compile(r"Sta\.?\s*(\d+\s*[+\-]\s*\d+(?:\.\d+)?)(?:\s*(?:ถึง|–|-)\s*(?:Sta\.?\s*)?(\d+\s*[+\-]\s*\d+(?:\.\d+)?))?", re.I)
BARE_RX = re.compile(r"(?<![\d.])(\d\+\d{3})(?![\d])")


def split_sta(text):
    stas = [fmt_sta(m.group(1), m.group(2)) for m in STA_RX.finditer(text)]
    rest = STA_RX.sub(" ", text)
    stas += [fmt_sta(m.group(1)) for m in BARE_RX.finditer(rest)]
    rest = BARE_RX.sub(" ", rest)
    rest = re.sub(r"\s+", " ", rest).strip(" -,")
    rest = re.sub(r"\b(PVC|AC|ST\.?|HDPE)\s*(\d{3})\s*มม", lambda m: f"{m.group(1).rstrip('.')} Ø{m.group(2)} มม", rest)
    return rest, stas


def date_slip_ok(fdate, rdate, fi):
    """ผู้รับจ้างเขียนวันที่ในใบเป็นวันถัดไป (วันที่ส่ง) ขณะที่ชื่อไฟล์ถูก
    ยอมรับเมื่อวันที่ในใบ = วันตามชื่อไฟล์ + 1 วันพอดี และไฟล์เข้า Drive ก่อน 17:00 น. ของวันที่ในใบ
    (งานของวันนั้นยังไม่จบ จึงเป็นผลงานของวันตามชื่อไฟล์) กรณีอื่นยังหยุดให้คนดู"""
    try:
        f = datetime.date(fdate[0] - 543 if fdate[0] > 2400 else fdate[0], fdate[1], fdate[2])
        r = datetime.date(rdate[0] - 543 if rdate[0] > 2400 else rdate[0], rdate[1], rdate[2])
    except (ValueError, TypeError):
        return False
    if r - f != datetime.timedelta(days=1):
        return False
    mt = fi.get("modifiedTime") or ""
    try:
        up = datetime.datetime.strptime(mt[:19], "%Y-%m-%dT%H:%M:%S") + datetime.timedelta(hours=7)
    except ValueError:
        return False
    return up.date() == r and up.hour < 17


def parse_report(pdf):
    W = page1_words(pdf)
    hdr = find_word(W, r"^ผลงานวันที่")
    end = find_word(W, r"^\(รายละเอียด")
    if not hdr or not end:
        raise NeedsHuman("อ่านแบบฟอร์มไม่ได้", f"ไม่พบหัวตาราง 'ผลงานวันที่' หรือ '(รายละเอียด...' ใน `{os.path.basename(pdf)}`")
    hdr_row = join([w for w in W if abs(w.y0 - hdr.y0) < 4 and w.x0 < 260])
    m = re.search(r"(\d{1,2})\s*/\s*(\d{1,2})\s*/\s*(\d{4})", hdr_row)
    if not m:
        raise NeedsHuman("อ่านวันที่ไม่ได้", f"แถวหัว `{hdr_row}` ใน `{os.path.basename(pdf)}`")
    date = (int(m.group(3)), int(m.group(2)), int(m.group(1)))
    lab = [w for w in W if w.t.startswith("ลักษณะงาน") and hdr.y0 < w.y0 < hdr.y0 + 60]
    y_items = (lab[0].y1 + 1) if lab else hdr.y0 + 50
    body = [w for w in W if y_items <= w.y0 < end.y0 - 1]

    # ตารางผลงานสะสม (คอลัมน์ขวา)
    table = {}
    for y, ws in rows([w for w in body if w.x0 >= 405]):
        label = join([w for w in ws if w.x1 <= 500])
        today = [w for w in ws if 495 <= w.x0 < 530]
        cum = [w for w in ws if w.x0 >= 530]
        for rx, key in TABLE_ROWS:
            if re.search(rx, label):
                t = num(today[0].t) if today else None
                c = num(cum[0].t) if cum else None
                if t is None or c is None:
                    raise NeedsHuman("อ่านตารางผลงานสะสมไม่ครบ",
                                     f"แถว `{label}` ใน `{os.path.basename(pdf)}` ไม่มีตัวเลขวันนี้/ถึงวันนี้ครบ")
                table[key] = (t, c)
                break
    missing = [k for _, k in TABLE_ROWS if k not in table]
    if missing:
        raise NeedsHuman("อ่านตารางผลงานสะสมไม่ครบ", f"ไม่พบแถว {missing} ใน `{os.path.basename(pdf)}`")

    # รายการงาน (คอลัมน์ซ้าย) + ปริมาณ (คอลัมน์ปริมาณ)
    items = []
    for y, ws in rows([w for w in body if w.x0 < 300]):
        left = [w for w in ws if w.x1 <= 216]
        qty = [w for w in ws if 216 < w.x1 <= 262]
        pcs = [w for w in ws if 262 < w.x1 <= 300]
        lt = join(left)
        if lt:
            if lt.startswith("-") or not items:
                items.append({"text": lt.lstrip("- ").strip(), "qty": [], "pcs": []})
            else:
                items[-1]["text"] += " " + lt
        if items:
            items[-1]["qty"] += [w.t for w in qty]
            items[-1]["pcs"] += [w.t for w in pcs]
    for it in items:
        it["qty"] = re.sub(r"\s+", " ", " ".join(it["qty"])).strip()
        it["desc"], it["stas"] = split_sta(it["text"])
    return {"date": date, "table": table, "items": items}


# ---------------------------------------------------------------- classify
def classify(desc):
    for rule in CFG["rules"]:
        if re.search(rule["match"], desc):
            return rule
    return None


def qty_value(q, unit_rx):
    m = re.search(r"([\d,]+(?:\.\d+)?)\s*" + unit_rx, q)
    return num(m.group(1)) if m else None


# ----------------------------------------------------------- data.js I/O
def read_state(js):
    g = lambda rx: re.search(rx, js, re.S)
    st = {
        "PVC": float(g(r"PVC:\s*\{\s*laidM:\s*([\d.]+)").group(1)),
        "AC": float(g(r"AC:\s*\{[^}]*laidM:\s*([\d.]+)").group(1)),
        "pile600": float(g(r"pileCount:\s*([\d.]+)").group(1)),
        "supInst": float(g(r"supportCount:\s*([\d.]+)").group(1)),
        "ST": float(g(r"ST:\s*\{\s*laidM:\s*([\d.]+)").group(1)),
    }
    m = g(r"^const PID903_AUTO = (\{.*?\});$")
    auto = json.loads(m.group(1)) if m else {"cum": {}}
    st.update(auto.get("cum", {}))
    last = re.findall(r'\{ date: "([^"]+)"', js[js.index("const PID903_DAILY"):js.index("const PID903_MONTHLY")])[-1]
    return st, auto, parse_th_date(last)


def f(x):
    return f"{x:.2f}".rstrip("0").rstrip(".")


def js_str(s):
    return json.dumps(s, ensure_ascii=False)


# -------------------------------------------------------------------- main
def run(args):
    path = os.path.join(ROOT, "data.js")
    js = open(path, encoding="utf-8").read()
    state, auto, last = read_state(js)

    drive = open_drive(args.local_dir)
    if drive is None:
        step_summary("ยังไม่ได้ตั้ง secret `GDRIVE_SA_KEY` จึงยังไม่ทำอะไร (ดู tools/auto/README.md)")
        return 0
    files = []
    listing = drive.list_folder(CFG["drive_folder_id"])
    seen = 0
    for f_ in listing:
        m = re.match(CFG["file_pattern"], f_["name"], re.I)
        if m:
            seen += 1
            d, mo, y = (int(x) for x in m.groups())
            y = y + 2500 if y < 100 else y
            if (y, mo, d) > last:
                files.append(((y, mo, d), f_))
    files.sort(key=lambda t: t[0])
    print(f"Drive: เห็นไฟล์ในโฟลเดอร์ {len(listing)} ไฟล์ เป็นใบรายงาน {seen} ไฟล์ ใหม่ {len(files)} ไฟล์")
    if seen == 0:
        raise NeedsHuman("มองไม่เห็นใบรายงานใน Drive", "โฟลเดอร์ 01_Reports_Inbox ว่าง หรือยังไม่ได้แชร์ให้บัญชีบริการ (สิทธิ์ผู้มีสิทธิ์อ่าน) หรือชื่อไฟล์เปลี่ยนรูปแบบ")
    if not files:
        step_summary(f"PID-903: ไม่มีรายงานใหม่หลัง {th_date(last[2], last[1], last[0])} — ไม่ push")
        return 0
    dates = [d for d, _ in files]
    dup = sorted({d for d in dates if dates.count(d) > 1})
    if dup:
        raise NeedsHuman("มีรายงานวันเดียวกันมากกว่า 1 ไฟล์",
                         "วันที่ซ้ำ: " + ", ".join(th_date(d[2], d[1], d[0]) for d in dup))

    records, extra_add, notes = [], {}, []
    with tempfile.TemporaryDirectory() as td:
        for fdate, fi in files:
            pdf = drive.download(fi["id"], os.path.join(td, "r.pdf"))
            try:
                rep = parse_report(pdf)
            except NeedsHuman as e:
                e.body = f"ไฟล์ `{fi['name']}`\n\n" + e.body
                raise
            if rep["date"] != fdate and not date_slip_ok(fdate, rep["date"], fi):
                raise NeedsHuman("วันที่ในไฟล์ไม่ตรงกับชื่อไฟล์",
                                 f"`{fi['name']}` แต่ในใบเขียนผลงานวันที่ {th_date(rep['date'][2], rep['date'][1], rep['date'][0])}")
            dlabel = th_date(fdate[2], fdate[1], fdate[0])
            if rep["date"] != fdate:
                notes.append(f"{dlabel}: ในใบเขียนวันที่ {th_date(rep['date'][2], rep['date'][1], rep['date'][0])} "
                             f"แต่ส่งเข้า Drive ก่อนจบวันนั้น จึงถือวันที่ตามชื่อไฟล์")
            # ตรวจยอดต่อเนื่อง
            bad = []
            accept = CFG.get("cum_accept", {}).get(fi["name"], {})
            for k, (t, c) in rep["table"].items():
                prev = state.get(k)
                if prev is not None and abs(prev + t - c) > 0.011 and k in accept:
                    notes.append(f"{dlabel}: {k} ยอดเดิม {f(prev)} + วันนี้ {f(t)} ไม่เท่ายอดในใบ {f(c)} — ใช้ยอดในใบ ({accept[k]})")
                elif prev is not None and abs(prev + t - c) > 0.011:
                    bad.append(f"- {k}: ยอดเดิม {f(prev)} + วันนี้ {f(t)} = {f(prev + t)} แต่ใบรายงานเขียนสะสม {f(c)}")
            if bad:
                raise NeedsHuman(f"ยอดสะสมไม่ต่อเนื่อง ({dlabel})",
                                 f"ใบรายงาน `{fi['name']}`\n" + "\n".join(bad) +
                                 "\n\nอาจมีใบรายงานวันก่อนหน้าหายไป หรือผู้รับจ้างแก้ยอด")
            # จัดหมวดงาน
            texts, segs = [], []
            for it in rep["items"]:
                rule = classify((it["desc"] + " " + " ".join(it["stas"])).strip())
                if rule is None or rule["kind"] == "human":
                    why = rule["why"] if rule else "ไม่รู้จักงานชนิดนี้ (ไม่อยู่ในรายการที่สคริปต์รู้จัก)"
                    raise NeedsHuman(f"งานที่ต้องให้คนตัดสิน ({dlabel})",
                                     f"ใบรายงาน `{fi['name']}` มีรายการ:\n\n> {it['text']}  {it['qty']}\n\n"
                                     f"เหตุผล: {why}\n\nต้องจับคู่กับรายการ BOQ/ราคา หรือเพิ่มกฎใน `tools/auto/config_903.json`")
                if rule["kind"] == "none":
                    sta = " / ".join(it["stas"])
                    texts.append(it["desc"] + (f" {sta}" if sta else ""))
                    if sta:
                        segs.append(f"{sta} ({it['desc']})")
                    continue
                q = it["qty"]
                if rule["kind"] == "extra":
                    v = rule["qty_fixed"] if "qty_fixed" in rule else qty_value(q, rule["unit_rx"])
                    if v is None:
                        raise NeedsHuman(f"อ่านปริมาณงานไม่ได้ ({dlabel})",
                                         f"`{fi['name']}`: `{it['text']}` ปริมาณ `{q}`")
                    extra_add.setdefault(rule["extra_item"], []).append((fdate, v))
                    q = f"{f(v)} {rule['unit']}"
                elif q:
                    q = re.sub(r"\s*(ตร\.?\s*ม\.?|ตรม\.?)$", " ตร.ม.", q)
                desc = it["desc"] + (f" {q}" if q else "")
                sta = " / ".join(it["stas"])
                texts.append(desc + (f" {sta}" if sta else ""))
                if sta:
                    segs.append(f"{sta} ({desc})")
            meters = round(sum(rep["table"][k][0] for k in PIPE_KEYS), 2)
            if meters == 0 and texts and not any(re.search(CFG["no_work_rx"], t) for t in texts):
                texts.append("ไม่มีงานวางท่อ")
            if not texts:
                texts = ["ไม่มีการดำเนินการก่อสร้าง"]
            records.append({"date": dlabel, "month": fdate[1], "segs": segs, "text": " · ".join(texts),
                            "meters": meters, "unconfirmed": False,
                            "reportUrl": CFG["report_url"].format(id=fi["id"])})
            for k, (t, c) in rep["table"].items():
                state[k] = c
            notes.append(f"{dlabel}: " + " · ".join(texts))

    # ---------------- เขียน data.js
    first, lastd = records[0]["date"], records[-1]["date"]
    span = short_span(files[0][0], files[-1][0])
    rec_js = ",".join(
        "\n\n  { date: %s, month: %d,\n    segs: %s,\n    text: %s,\n    meters: %s, unconfirmed: false, reportUrl: %s }"
        % (js_str(r["date"]), r["month"], "[" + ",".join(js_str(x) for x in r["segs"]) + "]", js_str(r["text"]),
           f(r["meters"]), js_str(r["reportUrl"])) for r in records)
    i0 = js.index("const PID903_DAILY = [")
    i1 = js.index("\n];", i0)
    js = js[:i1].rstrip() + "," + rec_js + "\n" + js[i1:]

    pipes = ("const PID903_PIPES = {\n"
             f"  PVC: {{ laidM: {f(state['PVC'])} }},\n"
             f"  AC:  {{ pileCount: {f(state['pile600'])}, supportCount: {f(state['supInst'])}, laidM: {f(state['AC'])} }},\n"
             f"  ST:  {{ laidM: {f(state['ST'])} }}\n"
             "};")
    js = re.sub(r"const PID903_PIPES = \{.*?\n\};", lambda _: pipes, js, count=1, flags=re.S)
    auto["cum"] = {k: round(state[k], 2) for k in ("pile700", "HDPE", "ST600", "supMade")}
    auto_line = "const PID903_AUTO = " + json.dumps(auto, ensure_ascii=False) + ";"
    if re.search(r"^const PID903_AUTO = ", js, re.M):
        js = re.sub(r"^const PID903_AUTO = .*$", lambda _: auto_line, js, count=1, flags=re.M)
    else:
        js = js.replace("const PID903_ASOF", "// PID903_AUTO — ยอดสะสมแถวที่ไม่ได้แสดงบนหน้าเว็บ ใช้ให้สคริปต์อัตโนมัติตรวจความต่อเนื่อง\n"
                        + auto_line + "\n\nconst PID903_ASOF", 1)

    # งานอื่นหลังสิ้นเดือน
    extra_note = []
    for item, adds in extra_add.items():
        js, msg = bump_extra(js, item, adds)
        extra_note.append(msg)

    today = datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None) + datetime.timedelta(hours=7)
    run_label = th_date(today.day, today.month, today.year + 543)
    pipe_note = " · ".join(f"{k} {f(state[k])}" for k in ("PVC", "AC", "ST"))
    build = (f"// buildInfo: อัพเดตอัตโนมัติ (GitHub Actions) {run_label} — เพิ่ม records {span} ({len(records)} records) · "
             f"ยอดสะสมต่อเนื่องทุกแถว · {pipe_note}" + (" · " + "; ".join(extra_note) if extra_note else "") +
             " · ไม่แตะ PID903_STA_SEGMENTS/STA_ASOF\n")
    js = re.sub(r'const PID903_ASOF = "[^"]*";', lambda _: f'const PID903_ASOF = "{lastd}";', js, count=1)
    js = js.replace("// PID903_AUTO", build + "// PID903_AUTO", 1)
    lines = js.split("\n", 1)
    js = lines[0] + f"\n// rev {run_label} (auto): รายงาน {span} · {pipe_note}" + (" · " + "; ".join(extra_note) if extra_note else "") + "\n" + lines[1]

    check_js(js, len(records))
    out = args.out or path
    open(out, "w", encoding="utf-8").write(js)
    head = headline(js)
    msg = (f"data.js: PID-903(R1) ถึง {lastd} (auto, +{len(records)} records)"
           + (f" — % รวม {head:.2f}%" if head is not None else ""))
    set_output("commit_message", msg)
    step_summary(f"### PID-903 อัปเดตแล้ว\n{msg}\n\n" + "\n".join("- " + n for n in notes) +
                 ("\n- งานอื่นหลังสิ้นเดือน: " + "; ".join(extra_note) if extra_note else ""))
    return 0


def short_span(a, b):
    if a == b:
        return th_date(a[2], a[1], a[0])
    if a[:2] == b[:2]:
        return f"{a[2]}–{b[2]} {TH_MON[b[1]]} {b[0]}"
    return f"{th_date(a[2], a[1], a[0])}–{th_date(b[2], b[1], b[0])}"


def check_js(js, n_new):
    """ตรวจว่า data.js ใหม่โหลดได้จริงด้วย node ก่อนเขียนทับ"""
    import subprocess
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, "v.js")
        open(p, "w", encoding="utf-8").write(re.sub(r"^const ", "global.", js, flags=re.M))
        code = ("require(%s);const d=PID903_DAILY;if(!Array.isArray(d)||!d.length)throw 'daily';"
                "if(d[d.length-1].date!==PID903_ASOF)throw 'asof';"
                "if(!PID903_STA_SEGMENTS||!PID903_MONTHLY.extraAfter)throw 'keys';console.log('OK',d.length)") % json.dumps(p)
        r = subprocess.run(["node", "-e", code], capture_output=True, text=True)
    if r.returncode != 0:
        raise NeedsHuman("data.js ที่สร้างใหม่โหลดไม่ผ่าน", "```\n" + (r.stderr or r.stdout)[-1500:] + "\n```")
    print("check_js:", r.stdout.strip())


def bump_extra(js, item, adds):
    i0 = js.index("extraAfter: [")
    i1 = js.index("\n  ]", i0)
    seg = js[i0:i1]
    m = re.search(r'\{ date: "([^"]*)", item: ' + re.escape(js_str(item)) + r', qty: ([\d.]+),', seg)
    add = sum(v for _, v in adds)
    ys = {(d[0], d[1]) for d, _ in adds}
    if len(ys) != 1:
        raise NeedsHuman("งานอื่นข้ามเดือน", f"{item} มีงานหลายเดือนในรอบเดียว ต้องดูรายงานประจำเดือนก่อน")
    y, mo = ys.pop()
    days = [d[2] for d, _ in adds]
    rule = next(r for r in CFG["rules"] if r.get("extra_item") == item)
    if m:
        old_date, old_q = m.group(1), float(m.group(2))
        if f"{TH_MON[mo]} {y}" not in old_date:
            raise NeedsHuman("งานอื่นข้ามเดือน", f"{item}: รายการเดิม `{old_date}` แต่งานใหม่อยู่เดือน {TH_MON[mo]} {y} "
                                               "— ต้องใส่รายงานประจำเดือนก่อน (ล้าง extraAfter)")
        if rule.get("date_style") == "list":
            new_date = re.sub(r"\s+" + re.escape(TH_MON[mo]) + r"(\s+\d{4})?", "", old_date).strip()
            new_date = ", ".join([new_date] + [str(x) for x in days]) + f" {TH_MON[mo]} {y}"
        else:
            start = re.match(r"(\d+)", old_date).group(1)
            new_date = f"{start}–{max(days)} {TH_MON[mo]} {y}"
        new_q = round(old_q + add, 2)
        seg = seg.replace(m.group(0), f'{{ date: "{new_date}", item: {js_str(item)}, qty: {f(new_q)},', 1)
        msg = f"{rule['short']} +{f(add)} = {f(new_q)} {rule['unit']}"
    else:
        new_date = (", ".join(str(x) for x in days) if rule.get("date_style") == "list"
                    else f"{min(days)}–{max(days)}") + f" {TH_MON[mo]} {y}"
        entry = (f'\n    {{ date: "{new_date}", item: {js_str(item)}, qty: {f(add)}, '
                 f'unit: "{rule["unit"]}", price: {rule["price"]} }},')
        seg = seg.replace("extraAfter: [", "extraAfter: [" + entry, 1)
        msg = f"{rule['short']} {f(add)} {rule['unit']} (รายการใหม่)"
    return js[:i0] + seg + js[i1:], msg


def headline(js):
    """% ความก้าวหน้ารวม (สูตรเดียวกับหน้าเว็บ) ไว้ใส่ในข้อความ commit"""
    try:
        mon = js[js.index("const PID903_MONTHLY"):]
        actual = json.loads(re.search(r"actualMonthly:\s*(\[[^\]]*\])", mon).group(1))
        rq = re.search(r"reportQty:\s*\{([^}]*)\}", mon).group(1)
        bq = re.search(r"baseQty:\s*\{([^}]*)\}", mon).group(1)
        g = lambda s, k: float(re.search(k + r":\s*([\d.]+)", s).group(1))
        st, _, _ = read_state(js)
        money = 0
        for t, price in CFG["pipe_price"].items():
            base = max(g(bq, f"{t}_laidM"), g(rq, f"{t}_laidM"))
            money += max(0, st[t] - base) * price
        ex = js[js.index("extraAfter: ["):]
        ex = ex[:ex.index("\n  ]")]
        for q, p in re.findall(r"qty: ([\d.]+), unit: \"[^\"]*\", price: ([\d.]+)", ex):
            money += float(q) * float(p)
        return sum(actual) + money / CFG["contract_value"] * 100
    except Exception as e:  # ไม่ให้เรื่องตัวเลขสรุปทำให้รอบล้ม
        print("headline:", e)
        return None


def monthly_check(js):
    """ถึงวันที่ 3 ของเดือนแล้วแต่รายงานประจำเดือนเดือนก่อนยังไม่ได้ใส่ → แจ้งเตือน (ไม่หยุดรอบรายวัน)"""
    now = datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None) + datetime.timedelta(hours=7)
    if now.day < 3:
        return
    asof = re.search(r'asOf: "(\S+) (\d{4})"', js[js.index("const PID903_MONTHLY"):])
    pm = (now.replace(day=1) - datetime.timedelta(days=1))
    want = (pm.year + 543, pm.month)
    have = (int(asof.group(2)), MON_IDX[asof.group(1)])
    if have < want:
        open_issue(f"[PID-903] รายงานประจำเดือน {TH_MON[want[1]]} {want[0]} ยังไม่ได้ใส่",
                   f"% รายเดือนบนหน้าเว็บยังเป็นของ {TH_MON[have[1]]} {have[0]} "
                   f"เมื่อได้รายงานประจำเดือน {TH_MON[want[1]]} {want[0]} แล้ว ส่งให้ Claude อัปเดต "
                   "(ต่อท้าย actualMonthly, ตั้ง reportQty/baseQty ใหม่ และล้าง extraAfter)\n\n"
                   "Issue นี้เป็นแค่การแจ้งเตือน สคริปต์ยังอัปเดตรายงานประจำวันต่อตามปกติ")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--local-dir")
    ap.add_argument("--out")
    args = ap.parse_args()
    try:
        rc = run(args)
        if not args.local_dir:
            monthly_check(open(os.path.join(ROOT, "data.js"), encoding="utf-8").read())
        return rc
    except NeedsHuman as e:
        set_output("blocked", "1")
        url = open_issue("[PID-903] " + e.title, e.body + ISSUE_FOOTER)
        step_summary(f"### PID-903 หยุดรอคนดู\n{e.title}\n\n{e.body}\n\nIssue: {url}")
        if args.out and os.path.exists(args.out):
            os.remove(args.out)
        return 2


if __name__ == "__main__":
    sys.exit(main())
