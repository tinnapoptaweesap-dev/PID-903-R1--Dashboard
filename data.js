// PID903_DATA — Dashboard data layer (PID-903(R1) เท่านั้น)
// rev 13 ธ.ค. 2569 (5): ลบหมายเหตุตรวจสอบออกจากข้อความรายวัน (text/segs) ตามที่ผู้ใช้สั่ง — ข้อความแสดงเฉพาะรายการงาน
// rev 13 ธ.ค. 2569 (4): เพิ่ม PID903_MONTHLY.extraAfter (งานอื่นหลังสิ้นเดือน ราคาตาม P-1 งวด 4) · แก้ข้อความ 7 ธ.ค.
// rev 13 ธ.ค. 2569 (3): เพิ่ม PID903_MONTHLY.reportQty (ปริมาณท่อตามรายงานประจำเดือน พ.ย.) และแก้ยอดสะสมในข้อความ 7 พ.ย. ให้ตรงใบรายงาน (PVC 815.7 / ST 187 / เสาเข็ม 799)
// rev 13 ธ.ค. 2569 (2): เพิ่ม PID903_PIPES.ST.laidM (281.6) และ PID903_MONTHLY.baseQty (ยอด ณ 30 พ.ย.) สำหรับ % ความก้าวหน้ารวมแบบเดินหน้าจากรายงานประจำเดือน
// rev 13 ธ.ค. 2569: เพิ่ม PID903_MONTHLY (ผลงาน % รายเดือนเทียบแผน) จากรายงานประจำเดือน ครั้งที่ 4 (พ.ย. 2569) — daily/pipes ไม่เปลี่ยน
// rev 7 ธ.ค. 2569: เพิ่ม records 30 พ.ย.–4 ธ.ค. (รวม 130 records) — ST 263.60→275.60 ม. · นอกนั้นนิ่ง
// rev 29 ต.ค. 2569: เพิ่ม records 20–26 ต.ค. (รวม 91 records) — PVC 785.7→815.7 ม. (+12 วันที่ 20, +18 วันที่ 25) · ST 148→162 ม. (+14 วันที่ 24) · HDPE ชั่วคราว 49→65.10 ม. (21 ต.ค. unconfirmed) · AC 1,663 / เสาเข็ม 789/12 / Support 776/712 นิ่ง
// อัพเดทล่าสุด: 16 ก.ย. 2569 (ใบรายงานผลงานประจำวันผู้รับจ้าง 28 ก.ค.–16 ก.ย. 2569, Google Drive inbox)
// buildInfo: rebuilt 18 ก.ย. 2569 (อัพเดต 903 cycle) — เพิ่ม records 47-51 (12-16 ก.ย.) จาก Report 12-9-69.pdf ถึง 16-9-69.pdf
//   - Records 1-42 (28 ก.ค.-07 ก.ย.): คัดลอกจาก data.js เดิมบน GitHub ไม่มีการแก้ไข
//   - Records 43-46 (8-11 ก.ย.): เพิ่มใหม่รอบนี้ จาก Report 08-9-69.pdf, 09-9-69.pdf, 10-9-69.pdf, 11-9-69.pdf
//     chain-validate: เสาเข็ม 744→756→771→771→771 (+12 วันที่ 8, +15 วันที่ 9 ✓) | PVC 642→642→642→642→684 (+42 วันที่ 11 ✓)
//     | AC laidM 900→900→900→900→900 (นิ่ง) | ST 58→58→58→58→68 (+10 วันที่ 11 ✓)
//     | ติดตั้ง Support 448→448→448→461→467 (+13 วันที่ 10, +6 วันที่ 11 ✓ สอดคล้อง chain ต่อเนื่องจากฐาน 448)
//   - Record 8 ก.ย.: กดเสาเข็ม STA.1+900-1+930 12 ต้น (สะสม 756 ✓)
//     ⚠ ผลิตหัว Support สะสมกระโดดจาก 563 เป็น 580 หัว (+17) ทั้งที่รายงาน "วันนี้"=0 หัว ไม่สอดคล้อง chain
//     ยึดตัวเลขสะสมตามรายงาน (580) ไว้ก่อน ตั้ง unconfirmed:true รอยืนยัน C7 (เป็นคนละประเด็นจากส่วนต่างติดตั้ง Support ที่ 7 ก.ย.)
//   - Record 9 ก.ย.: กดเสาเข็ม STA.2+042-2+077 15 ต้น (สะสม 771 ✓) — รายการอื่นนิ่ง
//   - Record 10 ก.ย.: ติดตั้งหัว Support รับ AC STA.2+042-2+077 13 หัว (สะสม 461 — ฐาน 448+13=461 ✓)
//     · ท่อ ST Ø300 เข้าหน่วยงาน (ของเข้าไซต์ ไม่นับปริมาณก่อสร้างสะสม)
//   - Record 11 ก.ย.: ติดตั้งหัว Support รับ AC STA.1+918-1+930 6 หัว (สะสม 467 — ฐาน 461+6=467 ✓)
//     · วางท่อ PVC STA.0+834-0+876 42 ม. (สะสม 684 — ฐาน 642+42=684 ✓) · วางท่อ ST STA.2+064-2+074 10 ม. (สะสม 68 — ฐาน 58+10=68 ✓)
// ⚠ ประเด็นเฝ้าระวัง ณ 11 ก.ย. 2569: (1) ติดตั้ง Support 7 ก.ย. ยังไม่ยืนยัน C7 (ฐาน 448 อาจคลาดเคลื่อน -10 จากที่คาด 458)
//   (2) ผลิตหัว Support 8 ก.ย. กระโดด +17 ทั้งที่ "วันนี้"=0 ยังไม่ยืนยัน C7
//   (3) ช่องว่างผลิต(580)-ติดตั้ง(467) = 113 หัว ยังคงเป็นคอขวด (ลดจาก 115 หัวเมื่อ 7 ก.ย. แต่ยังมีนัยสำคัญ)
// ⚠ ประเด็นเฝ้าระวัง ณ 16 ก.ย. 2569: ส่วนต่างผลิต-ติดตั้งหัว Support ล่าสุดคือ 600 ผลิต vs 467 ติดตั้ง
//   (ส่วนต่าง 133 หัว) ขยายกว้างขึ้นจาก 115 หัว ณ 7 ก.ย. เนื่องจากมีการผลิตเพิ่ม (+10 หัว วันที่ 15 และ 16 ก.ย.) แต่ไม่มีการติดตั้งเพิ่มเลย
//   ตั้งแต่ 11 ก.ย. เป็นต้นมา (5 วันทำการติดต่อกัน) ควรสอบถามแผนแก้ไข (Recovery Plan) จากผู้จัดการสนาม (นายสมเกียรติ) เป็นลายลักษณ์อักษรก่อนการประชุมคณะกรรมการครั้งถัดไป
// หมายเหตุ 16 ก.ย. 2569: รายงาน 12 ก.ย. ระบุติดตั้ง Support 6 หัว/สะสม 467 ซ้ำกับตัวเลข 11 ก.ย. ทุกประการ (เข้าข่าย template carry-forward)
//   ยึดยอดสะสม 467 เป็นหลัก · รายงาน 15 ก.ย. ระบุรายการ STA.3+579–3+591 เป็น "ท่อ PVC" 12 ม. แต่ยอดสะสม PVC นิ่งที่ 714 ม. (คาดว่าพิมพ์ผิดชนิดท่อ ควรเป็น ST)
//   ทั้งสองรายการยัง unconfirmed รอยืนยัน C7
// FIX 22 ส.ค. 2569 (รอบตรวจพบบั๊ก): PID903_PIPES.AC ขาด field "laidM" — งานวางท่อ AC ที่บันทึกใน
//   PID903_DAILY ตั้งแต่ 17 ส.ค. ไม่เคยถูกดึงขึ้น dashboard เลยเพราะไม่มีที่เก็บค่า เพิ่ม laidM เข้าไปแล้ว
//   บันทึกเดิม (26-28 ส.ค.) ยังคง unconfirmed รอยืนยัน C7 ตามเดิม — เพิ่ม record 3 ก.ย. (HDPE) และ 7 ก.ย. (Support) เป็น unconfirmed ใหม่

// buildInfo: อัพเดต 903 วันที่ 6 ต.ค. 2569 — เพิ่ม records 25 ก.ย.–5 ต.ค. (11 records) จาก Report 25-9-69 ถึง 5-10-69
//   chain: AC 1,115→1,150→1,185→1,193→1,283 ✓ | Support ติดตั้ง 647→652 (+5 วันที่ 5 ต.ค.) ✓ | เสาเข็ม 789/12 นิ่ง | ST 115 นิ่ง
//   ⚠ PVC สะสมตามรายงาน 25 ก.ย. = 741 ม. (ต่ำกว่าฐาน 24 ก.ย. 753+6=759 อยู่ 18 ม.) ยึดตามรายงาน unconfirmed รอ C7
//   ⚠ ผลิต Support 25 ก.ย. สะสม 710 (ฐาน 670+20=690 ส่วนต่าง +20) unconfirmed รอ C7 — 29 ก.ย. +20 → 730
// buildInfo: อัพเดต 903 วันที่ 16 ต.ค. 2569 — เพิ่ม records 6–15 ต.ค. (10 records) จาก Report 6-10-69 ถึง 15-10-69 (อ่านจาก OCR text layer — ไม่ได้ vision-read ต้นฉบับ ให้ C7 ไขว้ตัวเลข)
//   chain: AC 1,283→1,433→1,468→(นิ่ง)→1,528→1,603 ✓ | PVC 741→748.5→759→766.5→773.7 ✓ | ST 115→124→136 ✓ | Support ติดตั้ง 652→654→671→712 ✓ | ผลิต Support 730→776 (+46, 6 ต.ค.) ✓ | เสาเข็ม 789/12 นิ่ง
//   ⚠ ST 11 ต.ค. ระบุ STA.3+170–3+182 12 ม. ซ้ำช่วงเดียวกับที่วางแล้ว 21 ส.ค. (STA.3+169–3+182 12 ม.) — ยอดสะสมรายงาน 124→136 ยึดตามรายงาน unconfirmed รอ C7
//   ⚠ PVC 9/10/11/13 ต.ค. ต่อจากฐาน 741 ที่ยังไม่ยืนยัน (ส่วนต่างค้างสูงสุด ~42 ม. — ดู current-state) จึงตั้ง unconfirmed ตามฐาน
//   ⚠ 8–9 ต.ค. เทคอนกรีตหัว Support 19+21 หัว (STA.0+200 / 0+120–0+172) แต่ยอดติดตั้งสะสมไม่ขยับ (654) จนถึง 10–11 ต.ค. (+17,+41) — ต้องยืนยันว่าเทหัวที่ติดตั้งแล้วหรือเป็นหัวใหม่ (กรณีนับซ้ำ)
// buildInfo: อัพเดต 903 วันที่ 21 ต.ค. 2569 (v2) — เพิ่ม records 16–19 ต.ค. (4 records) จาก Report 16-10-69 ถึง 19-10-69 + อัปเดตแผนผัง STA (สั่งโดยเฉพาะ "และแปลน") (อ่านจาก OCR text layer — ไม่ได้ vision-read ต้นฉบับ ให้ C7 ไขว้ตัวเลข)
//   chain: PVC 773.7→785.7 (+12, 16 ต.ค.) ✓ | ST 136→142→148 (+6 วันที่ 16, +6 วันที่ 17) ✓ | AC 1,603→1,663 (+60, 17 ต.ค.) ✓ | เสาเข็ม 789/12, HDPE 49, ผลิต 776, ติดตั้ง Support 712 นิ่ง
//   ⚠ รายงาน 18 ต.ค. ช่อง "วันนี้" ของ ST แสดง 6 ม. (ค้างจากแบบฟอร์มวันก่อน) แต่ยอดสะสม 148 ไม่ขยับ และรายงาน 19 ต.ค. ยืนยัน 148 → ยึดยอดสะสม ST เพิ่ม 0 ม. วันที่ 18
//   ⚠ 17 ต.ค. กดเสาเข็มทำแท่นรับโค้ง 45° Ø300 4 จุด STA.3+210 (18 ต.ค. เทคอนกรีตแท่น) — ยอดเสาเข็มสะสม 789/12 ไม่ขยับ จึงไม่นับในยอดสะสมตามแบบฟอร์ม (ต้องยืนยันกับต้นฉบับว่าเป็นเสาเข็มคนละประเภท/ไม่อยู่ในรายการสะสม)
//   ⚠ PVC 16 ต.ค. ต่อจากฐาน 741 ที่ยังไม่ยืนยัน (ค้างจาก current-state) → unconfirmed ตามฐาน
//   ⚠ แผนผัง STA: ST 16–17 ต.ค. ระบุเพียงจุด STA.2+514 / 2+490 (6 ม.) — วาดเป็นช่วง [2514–2520] / [2490–2496] (สมมติจุดเริ่มต้นช่วง) ต้องไขว้กับแปลนรวมยาวและต้นฉบับ
//   ▶ แผนงานถัดไปตามรายงาน 19 ต.ค.: 20 ต.ค. ปล่อยน้ำเข้าท่อเพื่อทดสอบแรงดัน STA.3+020–3+665 และกด Sheet Pile บ่อดิน STA.0+350
// buildInfo: อัพเดต 903 วันที่ 5 พ.ย. 2569 — เพิ่ม records 27 ต.ค.–4 พ.ย. (9 records) จาก Report 27-10-69 ถึง 4-11-69 (อ่านจาก text layer ของ Drive — ไม่ได้ vision-read ต้นฉบับ ให้ C7 ไขว้ตัวเลข) · ไม่แตะ PID903_STA_SEGMENTS/STA_ASOF (ยังไม่สั่งอัปเดตแผนผัง)
//   chain: ST 162→166 (+4, 30 ต.ค. Sta 2+730) →178 (+12, 31 ต.ค. Sta 1+950–1+962) ✓ | เสาเข็ม 22×22×600: 789→799 (+10, 1 พ.ย. Sta 0+000) ✓ | PVC 815.7 / AC 1,663 / HDPE 65.10 / เสาเข็ม 700 = 12 / ผลิต Support 776 / ติดตั้ง 712 นิ่งตลอดช่วง
//   ⚠ รายงาน 2 และ 3 พ.ย. ช่อง “วันนี้” ของเสาเข็ม 22×22×600 แสดง 10 (ค้างจากแบบฟอร์ม 1 พ.ย.) แต่ยอดสะสม 799 ไม่ขยับ → ยึดยอดสะสม เพิ่ม 0 ต้น ทั้งสองวัน (unconfirmed รอ C7)
//   ⚠ 30 ต.ค. ท่อปลอก ST Ø600 ส่งหน้างาน 81 ม. (27 ท่อน × 3 ม.) — เป็นการส่งมอบวัสดุ ยังไม่ติดตั้ง ยอดสะสม ST Ø600 = 0 ไม่นับใน PIPES
//   ▶ แผนตามรายงาน 4 พ.ย.: ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน 1 (Sta 0+350), ขุดสำรวจบ่อดิน 2 (Sta 1+040), เทคอนกรีตแท่นรับสามทางและประตูน้ำ (Sta 0+000), ปรับระดับเตรียมซ่อมผิวทางเท้า (Sta 3+570)
// buildInfo: อัพเดต 903 วันที่ 15 พ.ย. 2569 — เพิ่ม records 7–11 พ.ย. (5 records) จาก Report 7-11-69 ถึง 11-11-69 (อ่านจาก text layer ของ Drive + ตรวจภาพต้นฉบับ 10 และ 11 พ.ย. ตรงกัน — ที่เหลือให้ C7 ไขว้ต้นฉบับ) · ไม่แตะ PID903_STA_SEGMENTS/STA_ASOF (ยังไม่สั่งอัปเดตแผนผัง)
//   chain: ST 187→197 (+10, 8 พ.ย. Sta 1+520) →209 (+12, 9 พ.ย. Sta 2+750) →216.60 (+7.60, 10 พ.ย. Sta 2+750) ✓ | PVC 815.7→857.7 (+42 = 7 ท่อน×6 ม., 10 พ.ย. Sta 1+150) ✓ | เสาเข็ม 22×22×600: 799→802 (+3, 10 พ.ย. Sta 0+120 รับแท่นสามทาง/ประตูน้ำ) ✓ | AC 1,663 / HDPE 65.10 / เสาเข็ม 700 = 12 / ผลิต Support 776 / ติดตั้ง 712 / ท่อปลอก ST Ø600 = 12 — คงเดิม
//   ⚠ รายงาน 11 พ.ย. ช่อง “วันนี้” (3 / 42 / 7.60) ค้างจากแบบฟอร์ม 10 พ.ย. แต่ยอดสะสมไม่ขยับและช่องปริมาณงานว่าง → ยึดยอดสะสม เพิ่ม 0
//   ⚠ ท่อปลอก Ø600 มม. บ่อดัน 1 Sta 0+350: ติดอุปสรรค (เสาเข็มถนน/คอนกรีตขวาง) ตั้งแต่ 6 พ.ย. — 11 พ.ย. ล้วงดินพบคอนกรีตขวาง, แผน 12 พ.ย. สกัดคอนกรีตออก ยอดสะสมท่อปลอก 12 ม. ไม่ขยับ
//   ▶ แผนตามรายงาน 11 พ.ย. (ทำ 12 พ.ย.): กด Sheet Pile บ่อดัน 2 Sta 1+040, สกัดคอนกรีตขวางท่อปลอก บ่อดัน 1, เทคอนกรีตแท่นรับสามทางและประตูน้ำ Sta 0+120
// buildInfo: อัพเดต 903 วันที่ 30 พ.ย. 2569 — เพิ่ม records 12–29 พ.ย. (18 records) จาก Report 12-11-69 ถึง 29-11-69 (อ่านจาก text layer ของ Drive — ไม่ได้ vision-read ต้นฉบับ ให้ C7 ไขว้ตัวเลข) · ไม่แตะ PID903_STA_SEGMENTS/STA_ASOF (ยังไม่สั่งอัปเดตแผนผัง)
//   chain: ST 216.60→222.60 (+6, 12 พ.ย.) →228.60 (+6, 14 พ.ย.) →239.60 (+11, 17 พ.ย.) →251.60 (+12, 18 พ.ย.) →257.60 (+6, 28 พ.ย.) →263.60 (+6, 29 พ.ย.) ✓ | PVC 857.7→869.7 (+12, 17 พ.ย.) →895.7 (+26, 28 พ.ย.) →930.7 (+35, 29 พ.ย.) ✓ | AC 1,663→1,673 (+10, 16 พ.ย. STA.2+900) ✓ | เสาเข็ม 802/12, HDPE 65.10, ท่อปลอก Ø600 = 12 ม., ผลิต Support 776 / ติดตั้ง 712 นิ่งตลอดช่วง
//   ⚠ ช่อง “วันนี้” ของเสาเข็ม 22×22×600 (3) ค้างจากแบบฟอร์ม 10 พ.ย. ถึง 15 พ.ย. และช่อง ST (12) ค้างในรายงาน 19 พ.ย. แต่ยอดสะสมไม่ขยับ → ยึดยอดสะสม เพิ่ม 0
//   ⚠ ท่อปลอก Ø600 มม. บ่อดัน 1 STA.0+350 ยอดสะสม 12 ม. ไม่ขยับตั้งแต่ 6 พ.ย.; 16 พ.ย. ทดลองดันท่อ GI 4 นิ้ว สรุปติดอุปสรรคที่ตำแหน่งเดิม 12 ม.; 18–19 พ.ย. สกัดคอนกรีต; 23–29 พ.ย. รายงานว่ารอถอน Sheet Pile บ่อดัน 1 / บ่อดัน 2 (STA.1+040) ติดอุปสรรคใต้ดิน — งานท่อปลอกยังเป็นประเด็นเส้นวิกฤต
//   ▶ แผนตามรายงาน 29 พ.ย. (ทำ 30 พ.ย.): ถอน Sheet Pile บ่อดัน 2 STA.1+040, ปูกระเบื้องทางเท้า 30 ตร.ม. STA.3+200, เทสน้ำ STA.1+150
// buildInfo: อัพเดต 903 วันที่ 7 ธ.ค. 2569 — เพิ่ม records 30 พ.ย.–4 ธ.ค. (5 records) จาก Report 30-11-69 ถึง 4-12-69 (อ่านจาก text layer ของ Drive — ไม่ได้ vision-read ต้นฉบับ ให้ C7 ไขว้ตัวเลข) · ไม่แตะ PID903_STA_SEGMENTS/STA_ASOF (ยังไม่สั่งอัปเดตแผนผัง)
//   chain: ST 263.60→269.60 (+6, 3 ธ.ค. STA.1+720) →275.60 (+6, 4 ธ.ค. STA.0+660) ✓ | PVC 930.7 / AC 1,673 / HDPE 65.10 / ท่อปลอก Ø600 = 12 ม. / เสาเข็ม 802 และ 12 / ผลิต Support 776 / ติดตั้ง 712 นิ่งตลอดช่วง — PID903_PIPES ไม่เปลี่ยน
//   ⚠ STA ของงานวางท่อ ST ตามแผนกับตามผลงานต่างกัน: 3 ธ.ค. แผน STA.1+700 / ผลงาน STA.1+720; 4 ธ.ค. แผน STA.0+820 / ผลงาน STA.0+660 (2 ธ.ค. แผน STA.0+720 ไม่ได้ทำ) — ใช้ STA ตามช่อง "ผลงาน" ต้องไขว้ต้นฉบับ/แปลนรวมยาว
//   ⚠ ถอน Sheet Pile บ่อดัน 2 (STA.1+040): 30 พ.ย. รื้อถอน → 2 ธ.ค. นำแผ่นออกจากหน้างาน → 3 ธ.ค. เคลียร์หน้างาน (อุปสรรคใต้ดินที่รายงานตั้งแต่ 26 พ.ย. ผ่านแล้ว) ; ท่อปลอก Ø600 บ่อดัน 1 (STA.0+350) ยอด 12 ม. ยังไม่ขยับ
//   ▶ แผนตามรายงาน 4 ธ.ค. (ทำ 5 ธ.ค.): วางท่อ ST 300 มม. 6 ม. STA.0+820, เทสน้ำ STA.1+150
// buildInfo: อัพเดต 903 วันที่ 13 ธ.ค. 2569 — เพิ่ม records 7–10 ธ.ค. (4 records) จาก Report 7-12-69 ถึง 10-12-69 (อ่านจาก text layer ของ Drive — ให้ C7 ไขว้ตัวเลข) · ไม่แตะ PID903_STA_SEGMENTS/STA_ASOF
//   chain: ST 275.60 (4 ธ.ค.) → 281.60 (7 ธ.ค., ช่อง "วันนี้" = 0) ⚠ +6 ม. ไม่มีใบรายงาน 5–6 ธ.ค. ใน inbox (แผนตามรายงาน 4 ธ.ค. = วางท่อ ST 6 ม. STA.0+820 วันที่ 5 ธ.ค. — น่าจะเป็นที่มา) → ตั้ง 7 ธ.ค. unconfirmed:true รอ C7
//   | PVC 930.7 / AC 1,673 / HDPE 65.10 / ท่อปลอก Ø600 = 12 ม. / เสาเข็ม 802 และ 12 / ผลิต Support 776 / ติดตั้ง 712 นิ่งตลอด 7–10 ธ.ค. — PID903_PIPES ไม่เปลี่ยน
//   ⚠ เทสน้ำ STA.1+750 ต่อเนื่อง 8–10 ธ.ค. หลังแก้ท่อรั่ว 8 ธ.ค. — ยังไม่มีรายงานผลผ่าน ; 8 ธ.ค. ตัดบรรจบ STA.0+000 1 จุด (ท่อเดิม ศก.150 มม.)
//   ⚠ ยังไม่พบใบรายงาน 11–12 ธ.ค. ใน inbox (ณ 13 ธ.ค.)
//   ▶ แผนตามรายงาน 10 ธ.ค. (ทำ 11 ธ.ค.): ปูกระเบื้องทางเท้า 30 ตร.ม. STA.3+050, เทสน้ำ STA.1+750
const PID903_ASOF = "10 ธ.ค. 2569";

const PID903_PIPES = {
  PVC: { laidM: 930.7 },
  AC:  { pileCount: 802, supportCount: 712, laidM: 1673 },
  ST:  { laidM: 281.6 }
};

// PID903_STA_SEGMENTS — เพิ่ม 27 ก.ย. 2569 สำหรับแผนผังผลงานตามแนวท่อ (Chainage Plan) แท็บ "ภาพรวมความก้าวหน้า"
// วิธีสร้าง: รวม (union) ช่วง STA จาก PID903_DAILY[].segs และ .text ทุกรายการที่มีการระบุตำแหน่งชัดเจน
// ตัดตำแหน่งที่ถูกรายงานซ้ำหลายวัน (เช่น STA.2+530-2+640 ปรากฏทั้ง 26 และ 27 ส.ค.) ออกไม่ให้นับซ้ำ
// ผลรวมความยาวจาก union นี้ (AC 1,105 ม. / PVC 779 ม. / ST 99 ม.) ใกล้เคียงยอดสะสมยืนยันแล้วใน PID903_PIPES
// (คลาดเคลื่อน ~1% เนื่องจากบางวันยังเป็น unconfirmed และบางรายการในรายงานไม่ระบุ STA เช่น AC 70 ม. วันที่ 3 ก.ย.)
// ตัวเลขทางการให้ยึดตาม PID903_PIPES เท่านั้น ชุดนี้ใช้เพื่อระบุ "ตำแหน่ง" บนแผนที่เท่านั้น ไม่ใช่แหล่งอ้างอิงปริมาณ
// สถานะ AC แบ่งเป็น 3 ชั้น (ลำดับความสำคัญ: laid > support > pile): กดเสาเข็มแล้ว → ติดตั้ง Support แล้ว → วางท่อ AC แล้ว
// อัพเดทรอบถัดไป: เมื่อมี record วันใหม่ใน PID903_DAILY ให้เติมช่วง STA ของกิจกรรมวันนั้นลงในอาเรย์ที่ตรงชนิด/สถานะ
// (ดูรายละเอียดวิธี parse ใน ways-of-working.md หัวข้อ "STA chainage plan")
// วันที่ข้อมูลตำแหน่ง STA นี้ครอบคลุมถึง (แก้เฉพาะเมื่อสั่งอัปเดตแผนผังนี้โดยเฉพาะ — ไม่ผูกกับ PID903_ASOF)
const PID903_STA_ASOF = "26 ต.ค. 2569";

// อัปเดตแผนผัง 29 ต.ค. 2569 (สั่งโดยเฉพาะ "พร้อมแปลน"): เติมช่วง STA ของ 20–26 ต.ค. 2569 (OCR-read ยังไม่ไขว้ต้นฉบับ)
//   · PVC 20 ต.ค. STA.2+860–2+872 (12 ม. — ตรงกับปริมาณ) รวมเข้ากับช่วงเดิม [2858,2870] เป็น [2858,2872]
//   · ยังไม่ลงแผนผัง (ตำแหน่ง/ทิศทางไม่ชัดจาก OCR รอไขว้ต้นฉบับ+แปลนรวมยาว): ST 14 ม. (24 ต.ค.), PVC 18 ม. STA.0−025 (25 ต.ค.)
//   · ไม่ลงงานอุปกรณ์/ทดสอบ/ชั่วคราว: โค้ง 45° STA.2+872 / 2+150 / SO-1 STA.0−025, หัวดับเพลิง STA.3+290, Sheet Pile/Bracing บ่อดิน STA.0+350, เทสน้ำ STA.3+020–3+665
// อัปเดตแผนผัง 21 ต.ค. 2569 (สั่งโดยเฉพาะ): เติมช่วง STA ของ 16–19 ต.ค. 2569 (OCR-read ยังไม่ไขว้ต้นฉบับ)
//   · AC 17 ต.ค. STA.0+120–0+180 (60 ม.) — ตรงกับปริมาณ · PVC 16 ต.ค. STA.2+520–2+532 (12 ม.)
//   · ST 16 ต.ค. จุด STA.2+514 (6 ม.) และ 17 ต.ค. จุด STA.2+490 (6 ม.) — วาดเป็น [2514,2520] และ [2490,2496] (สมมติจุดเริ่มต้นช่วง) รอไขว้ต้นฉบับ/แปลน
//   · ไม่ลงแท่นรับโค้ง 45° STA.3+210 (4 จุด) บ่อดิน Sheet Pile STA.0+350 และสามทาง BLOW OFF STA.3+020 เพราะเป็นงานอุปกรณ์/งานชั่วคราว ไม่ใช่ช่วงท่อ

// อัปเดตแผนผัง 16 ต.ค. 2569 (สั่งโดยเฉพาะ): เติมช่วง STA ของ 25 ก.ย.–15 ต.ค. 2569 (OCR-read ยังไม่ไขว้ต้นฉบับ)
//   · AC 6 ต.ค. ระบุ STA.0+290–0+560 (span 270 ม.) แต่ปริมาณวางจริง 150 ม. (เว้นช่วงทางเข้า-ออกที่ยังไม่วางท่อ ST) → แผนผังแสดง span เต็ม คลาดเกินจริง ~120 ม. ในช่วงนี้
//   · AC 14–15 ต.ค. span 70/90 ม. vs ปริมาณ 60/75 ม. (มีช่วงเว้นลักษณะเดียวกัน)
//   · ไม่ลง PVC 10 ต.ค. (10.5 ม.) และจุดโค้ง/หลบอุปสรรค SO-1 STA.3+290 เพราะป้าย STA คลุมเครือ/ไม่ใช่งานท่อ — ปริมาณยึด PID903_PIPES
//   · ST 11 ต.ค. (STA.3+170–3+182) ซ้อนกับ ST 3+169–3+182 ที่วางแล้วเมื่อ 21 ส.ค. → ไม่เกิดช่วงใหม่ รอยืนยัน C7
//   · หัว Support ตำแหน่งจุด (2+960 ×5, 2+980 ×2) ใช้ความกว้างประมาณ 2.5 ม./หัว
const PID903_STA_SEGMENTS = {
  AC_LAID:      [[-50,110],[120,180],[230,265],[290,560],[600,690],[750,810],[820,830],[1200,1275],[1295,1550],[1670,1760],[1860,1885],[1980,1988],[2050,2195],[2240,2640]],
  AC_SUPPORT:   [[-50,0],[10,100],[235,365],[375,470],[630,700],[705,750],[775,780],[810,820],[1550,1600],[1900,2050],[2960,2972],[2980,2985]],
  AC_PILE_ONLY: [[-45,0],[10,108],[200,235],[365,375],[470,498],[555,600],[780,795],[1050,1120],[2195,2240],[2700,2800],[2900,2950]],
  PVC_LAID:     [[-90,-66],[834,888],[1500,1524],[1600,1630],[1672,1750],[1850,1898],[2100,2118],[2520,2532],[2800,2854],[2858,2872],[3000,3075],[3150,3158],[3182,3190],[3208,3360],[3370,3550],[3580,3616]],
  ST_LAID:      [[841,850],[1694,1700],[1990,1995],[2064,2074],[2106,2112],[2490,2496],[2514,2520],[2844,2858],[3158,3167],[3169,3182],[3268,3280],[3380,3390],[3550,3562],[3570,3573]],
  HDPE:         [[2800,2865]],
  ST_BASE_PILES:[{start:2800,end:2900,count:28}]
};

const PID903_DAILY = [

  { date: "28 ก.ค. 2569", month: 7,
    segs: ["1+702-1+750", "3+490-3+550", "1+500-1+600", "1+900-2+000", "1+900-1+975"],
    text: "เริ่มบันทึกผลงานวันแรกหลัง NTP: วางท่อ PVC Ø300 มม. STA.1+702-1+750 และ STA.3+490-3+550 (รวม 108 ม.) · กดเสาเข็มสี่เหลี่ยม 0.22×0.22×6.00 ม. STA.1+500-1+600, STA.1+900-2+000 · หล่อหัว Support รับท่อ AC STA.1+900-1+975",
    meters: 108, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1TS69WEoUGcjozv8SVoFXIZnYri98pVwy/view?usp=drivesdk" },

  { date: "29 ก.ค. 2569", month: 7,
    segs: ["1+850-1+898", "3+430-3+490", "1+400-1+500", "2+000-2+250", "1+980-2+155", "1+900-1+970"],
    text: "วางท่อ PVC Ø300 มม. STA.1+850-1+898 และ STA.3+430-3+490 (รวม 108 ม., สะสม 216 ม.) · กดเสาเข็ม STA.1+400-1+500, STA.2+000-2+250 · หล่อหัว Support STA.1+980-2+155 · ติดตั้ง Support STA.1+900-1+970",
    meters: 108, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1XOqCm4J5VRceNkcW-zlKOITAS91mQ99W/view?usp=drivesdk" },

  { date: "30 ก.ค. 2569", month: 7,
    segs: ["1+672-1+702", "3+370-3+430", "2+250-2+450", "1+300-1+400", "2+160-2+230", "1+970-2+040"],
    text: "วางท่อ PVC Ø300 มม. STA.1+672-1+702 และ STA.3+370-3+430 (สะสม 306 ม.) · กดเสาเข็ม STA.2+250-2+450, STA.1+300-1+400 · หล่อหัว Support STA.2+160-2+230 · ติดตั้ง Support STA.1+970-2+040",
    meters: 90, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1aN32_PfPTJ6iRopwnJew8uwQrXNJnjCP/view?usp=drivesdk" },

  { date: "31 ก.ค. 2569", month: 7,
    segs: ["1+600-1+630", "3+300-3+360", "2+700-2+800", "2+230-2+305", "2+040-2+100"],
    text: "วางท่อ PVC Ø300 มม. STA.1+600-1+630 และ STA.3+300-3+360 (สะสม 396 ม.) · กดเสาเข็ม STA.2+700-2+800 · หล่อหัว Support STA.2+230-2+305 · ติดตั้ง Support STA.2+040-2+100",
    meters: 90, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1KYHlz-BHXrx4M3pA9z4UBXNT9Gq7RqiV/view?usp=drivesdk" },

  { date: "1 ส.ค. 2569", month: 8,
    segs: ["3+250-3+300", "2+305-2+405", "2+100-2+175"],
    text: "วางท่อ PVC Ø300 มม. STA.3+250-3+300 (สะสม 438 ม.) · หล่อหัว Support STA.2+305-2+405 · ติดตั้ง Support STA.2+100-2+175",
    meters: 42, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1jpJyT1_lYoZF-yrxOb4ysz2YgtoWLLEE/view?usp=drivesdk" },

  { date: "2 ส.ค. 2569", month: 8,
    segs: ["3+208-3+250", "2+405-2+480", "2+100-2+175"],
    text: "วางท่อ PVC Ø300 มม. STA.3+208-3+250 (สะสม 480 ม.) · หล่อหัว Support STA.2+405-2+480 · ติดตั้ง Support STA.2+100-2+175 · งานเคลียร์ถางปากทาง",
    meters: 42, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1xd8LscDrHU9LoNEXFKWiMdTO8PRI5QTq/view?usp=drivesdk" },

  { date: "3 ส.ค. 2569", month: 8,
    segs: ["1+510-1+600", "2+485-2+560", "2+200-2+300"],
    text: "กดเสาเข็ม STA.1+510-1+600 (สะสม 391 ต้น) · หล่อหัว Support STA.2+485-2+560 · ติดตั้ง Support STA.2+200-2+300",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1G_lqW82JyP1orbguMqb2eQA_6XN9l7Cq/view?usp=drivesdk" },

  { date: "4 ส.ค. 2569", month: 8,
    segs: ["1+510-1+600", "2+600-2+850"],
    text: "กดเสาเข็ม STA.1+510-1+600 (สะสม 406 ต้น) · หล่อหัว Support รับท่อ AC STA.2+600-2+850",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1GdcbXxqXPRVbWmV7gKqPj9cq9GxtzCMF/view?usp=drivesdk" },

  { date: "5 ส.ค. 2569", month: 8,
    segs: ["1+050-1+120", "2+600-2+850"],
    text: "กดเสาเข็ม STA.1+050-1+120 (สะสม 421 ต้น) · หล่อหัว Support รับท่อ AC STA.2+600-2+850",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1pGQjovxhf6GM8IbRamgfdSuQbrhwNuJJ/view?usp=drivesdk" },

  { date: "6 ส.ค. 2569", month: 8,
    segs: ["1+050-1+120", "2+600-2+850"],
    text: "กดเสาเข็ม STA.1+050-1+120 (สะสม 442 ต้น) · หล่อหัว Support รับท่อ AC STA.2+600-2+850",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1SiubJFTiNHK2-4EqpVKn2Emihc8db1Sp/view?usp=drivesdk" },

  { date: "7 ส.ค. 2569", month: 8,
    segs: ["0+700-0+800", "1+500-1+575"],
    text: "เคลียร์ถางปากกแนวท่อ AC STA.0+700-0+800 · หล่อหัว Support รับท่อ AC STA.1+500-1+575",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1qf9LYgNFjVER_X_EUC5vgJeMZOGH9utx/view?usp=drivesdk" },

  { date: "8 ส.ค. 2569", month: 8,
    segs: ["2+300-2+425", "1+050-1+225"],
    text: "ติดตั้งหัว Support รับท่อ AC STA.2+300-2+425 (สะสม 240 หัว) · หล่อหัว Support STA.1+050-1+225",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1LJ3SpC8rYK5RbFByMLZ_H7sL_DNRo79L/view?usp=drivesdk" },

  { date: "9 ส.ค. 2569", month: 8,
    segs: ["3+000-3+036"],
    text: "วางท่อ PVC Ø300 มม. STA.3+000-3+036 (สะสม 516 ม.)",
    meters: 36, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1ADH0Kbz8P2-9DNy-ryZSZ9lzE2VXTeWi/view?usp=drivesdk" },

  { date: "10 ส.ค. 2569", month: 8,
    segs: ["0+720-0+795"],
    text: "กดเสาเข็ม STA.0+720-0+795 (สะสม 472 ต้น) · ติดตั้งหัว Support รับท่อ AC 15 หัว (สะสม 255 หัว)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1HLvLyOViiMDjcrnjpkwdhM7dQDBG_kwa/view?usp=drivesdk" },

  { date: "11 ส.ค. 2569", month: 8,
    segs: ["0+683-0+700", "1+548-1+600"],
    text: "กดเสาเข็ม STA.0+683-0+700 (สะสม 479 ต้น) · ติดตั้งหัว Support รับท่อ AC STA.1+548-1+600 (สะสม 271 หัว)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1Xf884csYLZGKrlIqTGrUu1a6BikewlMd/view?usp=drivesdk" },

  { date: "12 ส.ค. 2569", month: 8,
    segs: ["0+665-0+680", "0+500-0+580"],
    text: "กดเสาเข็ม STA.0+665-0+680 (สะสม 485 ต้น) · เคลียร์ถางปากกเตรียมงานกดเสาเข็ม STA.0+500-0+580",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/10EWl4vH2yTScA3Bm2gJrmNrqgm3uN-GO/view?usp=drivesdk" },

  { date: "13 ส.ค. 2569", month: 8,
    segs: ["0+555-0+600"],
    text: "กดเสาเข็ม STA.0+555-0+600 (สะสม 503 ต้น)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1iL6SdaF3nmgDAY_O2t7MVHVRBBmxnM0b/view?usp=drivesdk" },

  { date: "14 ส.ค. 2569", month: 8,
    segs: ["0+555-0+600", "3+036-3+054"],
    text: "กดเสาเข็ม STA.0+555-0+600 (สะสม 519 ต้น) · วางท่อ PVC Ø300 มม. STA.3+036-3+054 (สะสม 534 ม.) · หล่อหัว Support +10 (สะสม 360) · ติดตั้ง Support +4 (สะสม 275)",
    meters: 18, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1oYRsMlGHOxgY3guY4M6hzwE5NUEXyu_7/view?usp=drivesdk" },

  { date: "15 ส.ค. 2569", month: 8,
    segs: ["STA.3+050-3+075 (สกัดพื้นเตรียมวาง PVC)"],
    text: "สกัดพื้นปูนแนววางท่อ PVC STA.3+050-3+075 · ขนย้ายท่อ AC ลงหน้างาน",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1JGgUFqN4fU84qd6-V-w-Q6wVzXCAcEyi/view?usp=drivesdk" },

  { date: "16 ส.ค. 2569", month: 8,
    segs: ["STA.3+050-3+075 (ท่อ PVC)"],
    text: "วางท่อ PVC Ø300 มม. STA.3+050-3+075 24 ม. (สะสม 558 ม.)",
    meters: 24, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1jc0rQR06SbjwXqxTKRyOwgP69OucYNdU/view?usp=drivesdk" },

  { date: "17 ส.ค. 2569", month: 8,
    segs: ["STA.0+400-0+440 (เสาเข็ม)", "STA.1+670 (ท่อ AC ข้ามถนน)", "STA.2+150-3+240 (สกัดผิวถนนเตรียมวาง AC)"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+400-0+440 (สะสมรายงาน 525 ต้น) · เริ่มวางท่อ AC Ø300 ข้ามถนน STA.1+670 90 ม. (สะสมครั้งแรก 90 ม.) · ผลิตหัว Support 15 หัว (สะสม 375), ติดตั้ง 20 หัว (สะสม 295)",
    meters: 90, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1G8gRhh3fokvQ9a1RjvntabUrEtykEZR9/view?usp=drivesdk" },

  { date: "18 ส.ค. 2569", month: 8,
    segs: ["STA.0+440-0+498 (เสาเข็ม)", "STA.1+450-1+537 (หัว Support รับท่อ AC)"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+440-0+498 (สะสม 548 ต้น) · ท่อ AC เข้าหน่วยงาน · ติดตั้งหัว Support รับท่อ AC STA.1+450-1+537 ( (สะสม 350 หัว)",
    meters: 0, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1P08AwgNr7zhdRBZvxLJWkrJ9BpWB9dBP/view?usp=drivesdk" },

  { date: "19 ส.ค. 2569", month: 8,
    segs: ["STA.0+440 (ฐานรับโค้ง)", "STA.2+240-2+310 (ท่อ AC)"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+440 ฐานรับโค้ง 7 ต้น (สะสม 565 ต้น) · วางท่อ AC Ø300 STA.2+240-2+310 70 ม. (สะสม 160 ม.) · ผลิตหัว Support (สะสม 420 หัว)",
    meters: 70, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1nmtt1j9lxKgMl81QXvus_Is4gN3Gia9X/view?usp=drivesdk" },

  { date: "20 ส.ค. 2569", month: 8,
    segs: ["STA.0+200-0+390 (เคลียร์ถาง)", "STA.1+475-1+550 (ท่อ AC)", "STA.2+310-2+390 (ท่อ AC)"],
    text: "เคลียร์ถางปากกาแนววาง AC STA.0+200-0+390 · วางท่อ AC Ø300 รวม 145 ม. (STA.1+475-1+550 65ม. + STA.2+310-2+390 80ม.) สะสม 305 ม. · งานเสาเข็มหยุด (0 ต้น) สะสมคงที่ 565 ต้น",
    meters: 145, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1HVpu-bYP_JOsLPwN3MJiusLiBBi64fb6/view?usp=drivesdk" },

  { date: "21 ส.ค. 2569", month: 8,
    segs: ["STA.0+235-0+300 (เสาเข็ม/แท่นรับโค้ง 45°)", "STA.1+470-1+475 (ท่อ AC)", "STA.3+169-3+182 (ท่อ ST)", "กม.2+450 (ท่อ AC เข้าหน่วยงาน)"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+235-0+300 ทำแท่นรับโค้ง 45° (6 ต้น) รวม 29 ต้น (สะสม 594 ต้น) · วางท่อ AC STA.1+470-1+475 5 ม. (สะสม 310 ม.) · วางท่อ ST STA.3+169-3+182 12 ม. · ท่อ AC เข้าหน่วยงานเพิ่มเติม กม.2+450 30 ม.",
    meters: 5, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1nmtt1j9lxKgMl81QXvus_Is4gN3Gia9X/view?usp=drivesdk" },
  { date: "22 ส.ค. 2569", month: 8,
    segs: ["STA.0+200-0+300 (เสาเข็ม/แท่นรับโค้ง 45°)", "STA.1+455-1+470 (ท่อ AC)", "STA.2+390-2+530 (ท่อ AC)", "STA.1+694-1+700 (ท่อ ST)"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+200-0+300 ทำแท่นรับโค้ง 45° (4 ต้น) รวม 38 ต้น (สะสม 632 ต้น) · วางท่อ AC Ø300 STA.1+455-1+470 และ STA.2+390-2+530 รวม 145 ม. (สะสม 455 ม.) · วางท่อ ST Ø300 STA.1+694-1+700 6 ม. (สะสม 18 ม.) · ผลิตหัว Support +15 (สะสม 465)",
    meters: 145, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1WstFLWJ0YPHIyPqTXv0pVtoeeYPLl2DO/view?usp=drivesdk" },

  { date: "23 ส.ค. 2569", month: 8,
    segs: ["STA.3+268-3+280 (ท่อ ST)"],
    text: "วางท่อ ST Ø300 STA.3+268-3+280 12 ม. (สะสม 30 ม.)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1bK6jRASmBg8257oFfNGPunz2FVU-KZT0/view?usp=drivesdk" },

  { date: "24 ส.ค. 2569", month: 8,
    segs: ["STA.2+800-2+900 (เตรียมวางท่อบายพาส HDPE)"],
    text: "เชื่อมท่อ HDPE Ø300 เตรียมงานวางท่อบายพาส STA.2+800-2+900 · ท่อ AC เข้าหน่วยงานเพิ่มเติม 18 ท่อน (ของเข้าไซต์ ไม่ใช่ท่อที่วางแล้ว) · ผลิตหัว Support +15 (สะสม 480)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1A0i8sHNi8KZeJ5fROAcXcJiTWYuqA0V_/view?usp=drivesdk" },

  { date: "25 ส.ค. 2569", month: 8,
    segs: ["STA.2+800-2+900 (เชื่อมท่อบายพาส HDPE)", "STA.3+380 (สกัดผิวถนนทางเข้าคอนโดฯ ชั้นที่ 2)", "STA.0+220-0+230 (เสาเข็ม)"],
    text: "เชื่อมท่อ HDPE Ø300 มม. เตรียมงานวางท่อบายพาส STA.2+800-2+900 · สกัดพื้นถนนทางเข้าคอนโดฯ STA.3+380 ชั้นที่ 2 (งานเตรียม) · กดเสาเข็มสี่เหลี่ยม STA.0+220-0+230 4 ต้น (สะสม 636 ต้น) · ย้ายโป๊ะไป STA.0+190 · ผลิตหัว Support +15 (สะสม 495)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1_v3w4rpKs8wwdJIW0b6R1AOZAKNgXCQX/view?usp=drivesdk" },

  { date: "26 ส.ค. 2569", month: 8,
    segs: ["STA.1+365-1+455 (ท่อ AC)", "STA.2+530-2+640 (ท่อ AC)", "STA.3+380-3+386 (ท่อ ST)", "STA.0+020-0+200 (เคลียร์พื้นที่กดเสาเข็ม)"],
    text: "วางท่อ AC Ø300 มม. STA.1+365-1+455 90 ม. และ STA.2+530-2+640 80 ม. (รวม 170 ม., สะสม 625 ม.) · วางท่อ ST Ø300 มม. STA.3+380-3+386 10 ม. (สะสม 40 ม.) · เคลียร์พื้นที่กดเสาเข็ม STA.0+020-0+200 (เสาเข็มคงที่ 636 ต้น) · ติดตั้ง Support (สะสม 355 หัว)",
    meters: 170, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1t-tqemLN0pv_kShaCAe2S82AatLdfCAB/view?usp=drivesdk" },

  { date: "27 ส.ค. 2569", month: 8,
    segs: ["STA.0+010-0+093 (เสาเข็ม)", "STA.1+340-1+375 (ท่อ AC)", "STA.2+530-2+640 (ท่อ AC เก่า)"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+010-0+093 34 ต้น (สะสม 670 ต้น) · วางท่อ AC Ø300 มม. STA.1+340-1+375 35 ม. และ STA.2+530-2+640 (เก่า) 40 ม. (รวมวันนี้ 75 ม., สะสมรายงาน 710 ม.) · ผลิตหัว Support +15 (สะสม 510) · ติดตั้ง Support +15",
    meters: 75, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1r1gYBW2QB2QB6u3T06sFGEOrC7dR6LXw/view?usp=drivesdk" },

  { date: "28 ส.ค. 2569", month: 8,
    segs: ["STA.0+093-0+108 (เสาเข็ม)", "STA.1+295-1+340 (ท่อ AC)", "STA.2+800-2+812 (ท่อ PVC)", "STA.1+305+1+340 (ติดตั้งหัว Support)", "หน้าโรงเรียนวัดท้องคุ้ง (ประตูน้ำ Ø300)"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+093-0+108 7 ต้น (สะสม 677 ต้น) · วางท่อ AC Ø300 มม. STA.1+295-1+340 45 ม. (สะสม 755 ม.) · วางท่อ PVC Ø300 มม. STA.2+800-2+812 12 ม. (สะสม 570 ม.) · ติดตั้งหัว Support รับท่อ AC STA.1+305+1+340 34 หัว (สะสม 404 หัว) · ติดตั้งประตูน้ำ Ø300 มม. หน้าโรงเรียนวัดท้องคุ้ง 2 ชุด · ผลิตหัว Support สะสมรายงาน 544 หัว",
    meters: 57, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1k03Q9Lvw5VjF3wvIzu9PFM61fZch40s7/view?usp=drivesdk" },

  { date: "29 ส.ค. 2569", month: 8,
    segs: ["STA.2+812-2+830 (ท่อ PVC)", "STA.1+200-1+305 (ติดตั้งหัว Support)", "หน้า รร.วัดท้องคุ้ง (ท่อโค้ง Ø150)"],
    text: "วางท่อ PVC Ø300 มม. STA.2+812-2+830 18 ม. (สะสม 588 ม.) · ติดตั้งหัว Support รับท่อ AC STA.1+200-1+305 31 หัว (สะสม 435 หัว) · ติดตั้งอุปกรณ์ท่อโค้ง Ø150 มม. หน้าโรงเรียนวัดท้องคุ้ง 2 ชุด",
    meters: 18, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1uOj9ABwJJRXJgeAyYCCgCaTVmoiFqkak/view?usp=drivesdk" },

  { date: "30 ส.ค. 2569", month: 8,
    segs: ["หน้าหมู่บ้านสังฆแลนด์ (ประตูน้ำ+สามทาง)"],
    text: "ติดตั้งอุปกรณ์ประตูน้ำ+สามทาง หน้าหมู่บ้านสังฆแลนด์",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1M6RlrntKvtTy8bYrkc7XlK5UzvkrjHXN/view?usp=drivesdk" },

  { date: "31 ส.ค. 2569", month: 8,
    segs: ["STA.2+830-2+854, STA.3+544-3+550 (ท่อ PVC)", "STA.3+550-3+562 (ท่อ ST)", "STA.2+800-2+900 (เตรียมท่อบายพาส)", "STA.0-045-0+000 (เสาเข็ม)"],
    text: "วางท่อ PVC Ø300 มม. STA.2+830-2+854 และ STA.3+544-3+550 รวม 30 ม. (สะสม 618 ม.) · วางท่อ ST Ø300 มม. STA.3+550-3+562 12 ม. (สะสม 52 ม.) · เตรียมงานวางท่อบายพาส HDPE STA.2+800-2+900 · กดเสาเข็มสี่เหลี่ยม STA.0-045-0+000 20 ต้น (สะสม 697 ต้น) · ผลิตหัว Support +10 (สะสม 554)",
    meters: 42, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1HDEkerJYgarmuPxyxDk-kIAkGR0dcYu6/view?usp=drivesdk" },

  { date: "1 ก.ย. 2569", month: 9,
    segs: ["STA.0-090--0-066 (ท่อ PVC)", "STA.2+800-2+900 (เตรียมท่อบายพาส)", "STA.0+350-0+400 (ถางป่าเคลียร์พื้นที่)"],
    text: "วางท่อ PVC Ø300 มม. STA.0-090--0-066 24 ม. (สะสม 642 ม.) · เตรียมงานวางท่อบายพาส HDPE STA.2+800-2+900 · ถางป่าเคลียร์พื้นที่กดเสาเข็ม STA.0+350-0+400 (งานเตรียม)",
    meters: 24, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/143dN0j3vvqRDOj4e-cI8ElNkrrdO91m0/view?usp=drivesdk" },

  { date: "2 ก.ย. 2569", month: 9,
    segs: ["STA.0+350-0+400 (เสาเข็ม)", "ท่อ AC เข้าหน่วยงาน"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+350-0+400 27 ต้น (สะสม 724 ต้น) · ท่อ AC Ø300 มม. เข้าหน่วยงาน 30 ท่อน (ของเข้าไซต์ ไม่ใช่ท่อที่วางแล้ว) · ผลิตหัว Support +9 (สะสม 563)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1TEecMafEOQ3Yzds-hhq0Wk2EmIw-iCLU/view?usp=drivesdk" },

  { date: "3 ก.ย. 2569", month: 9,
    segs: ["STA.0+410-0+450 (เสาเข็ม)", "STA.2+850-2+900 (ท่อบายพาส HDPE)", "STA.3+570 (ท่อโค้ง ST 90°)", "ท่อ AC Ø300"],
    text: "กดเสาเข็มสี่เหลี่ยม STA.0+410-0+450 20 ต้น (สะสม 744 ต้น) · วางท่อบายพาส HDPE Ø300 มม. STA.2+850-2+900 49.1 ม. · วางท่อโค้ง ST 90 องศา STA.3+570 1 ม. (สะสม 53 ม.) · วางท่อ AC Ø300 มม. 70 ม. (สะสม 825 ม.)",
    meters: 71, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/16e7ylAsB9ookRVc1xwngCqoXjdtg9GCq/view?usp=drivesdk" },

  { date: "4 ก.ย. 2569", month: 9,
    segs: ["STA.1+200-1+275 (ท่อ AC)"],
    text: "วางท่อ AC Ø300 มม. STA.1+200-1+275 75 ม. (สะสม 900 ม.)",
    meters: 75, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1WClvTDyEi1w60H7_89LVbLAeKCn-p7oB/view?usp=drivesdk" }

  ,
  { date: "5 ก.ย. 2569", month: 9,
    segs: ["ท่อ PVC เข้าหน่วยงาน"],
    text: "ไม่มีการดำเนินงานก่อสร้าง — มีเฉพาะท่อ PVC Ø300 มม. เข้าหน่วยงาน 41 ท่อน (ของเข้าไซต์ ไม่ใช่ท่อที่วางแล้ว)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1TIX2pzSu0vqZZ7EXv2tGiYL7RyB6bCfo/view?usp=drivesdk" },

  { date: "6 ก.ย. 2569", month: 9,
    segs: ["STA.3+570 (ขุดสำรวจงานวางท่อ)"],
    text: "ขุดสำรวจงานวางท่อ Ø300 มม. STA.3+570",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1RgKev-j5F4aN_NWK9OlEQFOr9tPIf0sy/view?usp=drivesdk" },

  { date: "7 ก.ย. 2569", month: 9,
    segs: ["STA.2+050-1+995 (ขุดดินเตรียมวางท่อ ST)", "STA.3+370-3+375 (ติดตั้งหัว Support รับ AC)"],
    text: "ขุดดินเตรียมวางท่อ ST Ø300 มม. STA.2+050-1+995 5 ม. (สะสม 58 ม.) · ติดตั้งหัว Support รับท่อ AC Ø300 มม. STA.3+370-3+375",
    meters: 5, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1Uz2LFuJTrG5OkpBNMgmp8xGzB1KOTvGe/view?usp=drivesdk" },

  { date: "8 ก.ย. 2569", month: 9,
    segs: ["STA.1+900-1+930 (กดเสาเข็ม)"],
    text: "กดเสาเข็มสี่เหลี่ยม 22×22×600 มม. STA.1+900-1+930 12 ต้น (สะสม 756 ต้น)",
    meters: 0, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1kXUl-sU8i3QpEUgjX8bO2n0N2B9rCrL4/view?usp=drivesdk" },

  { date: "9 ก.ย. 2569", month: 9,
    segs: ["STA.2+042-2+077 (กดเสาเข็ม)"],
    text: "กดเสาเข็มสี่เหลี่ยม 22×22×600 มม. STA.2+042-2+077 15 ต้น (สะสม 771 ต้น)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/11rcueJQmsATqOHQizs-kaAHJ_hM2FyTf/view?usp=drivesdk" },

  { date: "10 ก.ย. 2569", month: 9,
    segs: ["STA.2+042-2+077 (ติดตั้งหัว Support รับ AC)", "ท่อ ST Ø300 เข้าหน่วยงาน"],
    text: "ติดตั้งหัว Support รับท่อ AC Ø300 มม. STA.2+042-2+077 13 หัว (สะสม 461 หัว) · ท่อ ST Ø300 มม. เข้าหน่วยงาน",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1iSbzDUNFMwgdxoUtEwt_pRhEC7r0VdRO/view?usp=drivesdk" },

  { date: "11 ก.ย. 2569", month: 9,
    segs: ["STA.1+918-1+930 (ติดตั้งหัว Support รับ AC)", "STA.0+834-0+876 (วางท่อ PVC)", "STA.2+064-2+074 (วางท่อ ST)"],
    text: "ติดตั้งหัว Support รับท่อ AC Ø300 มม. STA.1+918-1+930 6 หัว (สะสม 467 หัว) · วางท่อ PVC Ø300 มม. STA.0+834-0+876 42 ม. 7 ท่อน (สะสม 684 ม.) · วางท่อ ST Ø300 มม. STA.2+064-2+074 10 ม. 1 ท่อน (สะสม 68 ม.)",
    meters: 52, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1kEVyJmkOPCwhJv3SWh5KEZH84QoMUORF/view?usp=drivesdk" },

  { date: "12 ก.ย. 2569", month: 9,
    segs: ["STA.2+100-2+130 (ขุดดินสกัดพื้นคอนกรีตแนว PVC)", "STA.0+841-0+850 / STA.3+570-3+573 (ท่อ ST)"],
    text: "ขุดดินและสกัดพื้นคอนกรีตแนววางท่อ PVC Ø300 มม. STA.2+100–2+130 · ท่อ ST Ø300 มม. เพิ่ม 12 ม. (สะสม 80 ม.)",
    meters: 12, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1F9P9RBpdPKMKkuRoGcW6CK7Szz346UhD/view?usp=drivesdk" },

  { date: "13 ก.ย. 2569", month: 9,
    segs: ["ไม่มีการดำเนินงาน"],
    text: "ไม่มีการดำเนินงานก่อสร้างในวันนี้",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/11u9GMEaL-rHRUAy-cf1ofVUA8wv72EiJ/view?usp=drivesdk" },

  { date: "14 ก.ย. 2569", month: 9,
    segs: ["STA.2+100-2+118 / STA.0+870-0+888 (วางท่อ PVC)", "STA.2+106-2+112 (วางท่อ ST)", "STA.3+578 (ท่อโค้ง 45° AC)"],
    text: "วางท่อ PVC Ø300 มม. STA.2+100–2+118 และ STA.0+870–0+888 รวม 30 ม. 5 ท่อน (สะสม 714 ม.) · วางท่อ ST Ø300 มม. STA.2+106–2+112 6 ม. 1 ท่อน (สะสม 86 ม.) · ติดตั้งท่อโค้ง 45 องศา Ø300 มม. AC ที่ STA.3+578 (2 ตัว) · ท่อ AC Ø300 มม. เข้าหน่วยงาน 30 ท่อน",
    meters: 36, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/10LrePMuRXPl36QAJ39iXqq-WajNBJm1K/view?usp=drivesdk" },

  { date: "15 ก.ย. 2569", month: 9,
    segs: ["STA.2+050-2+110 (วางท่อ AC)", "STA.3+573-3+579 (วางท่อ ST)", "STA.0+750-0+755 (กดเสาเข็ม)", "STA.3+579-3+591 (วางท่อ PVC)"],
    text: "วางท่อ AC Ø300 มม. STA.2+050–2+110 60 ม. 12 ท่อน (สะสม 960 ม.) · วางท่อ ST Ø300 มม. STA.3+573–3+579 6 ม. 1 ท่อน (สะสม 92 ม.) · กดเสาเข็ม 22×22×600 มม. STA.0+750–0+755 2 ต้น (สะสม 773 ต้น) · ผลิตหัว Support 10 หัว (สะสม 590) · ขนย้ายโป๊ะไปลงคลองกันยา STA.2+950",
    meters: 66, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1nNYlt_xN9zLUpBMjVYoz-jfpCFkfogNI/view?usp=drivesdk" },

  { date: "16 ก.ย. 2569", month: 9,
    segs: ["STA.2+110-2+195 (วางท่อ AC)", "คลองกันยา (เคลียร์พื้นที่กดเสาเข็มเอฟเฟรมรับท่อ ST)"],
    text: "วางท่อ AC Ø300 มม. STA.2+110–2+195 75 ม. 15 ท่อน (สะสม 1,035 ม.) · เคลียร์พื้นที่คลองกันยาเพื่อหาระยะกดเสาเข็มเอฟเฟรมรับท่อ ST Ø300 มม.",
    meters: 75, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1K8DtV0UmSvwnkAoqSEAVg5XC3HzclH5c/view?usp=drivesdk" },

  { date: "17 ก.ย. 2569", month: 9,
    segs: ["STA.2+900-2+950 (กดเสาเข็ม 22×22×700 มม. - ขนาดใหม่)"],
    text: "กดเสาเข็ม 22×22×700 มม. STA.2+900–2+950 12 ต้น (สะสม 12 ต้น)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/14S14NVx2Vaix-CPKkG1SP-qnkMjo43hy/view?usp=drivesdk" },

  { date: "18 ก.ย. 2569", month: 9,
    segs: ["STA.2+900 / STA.2+950 (กดเสาเข็ม 22×22×600)", "STA.1+860-1+885 (วางท่อ AC)", "ติดตั้งหัว Support รับท่อ AC (งานค้าง)", "หน้าโรงงานไดม่อนฯ (ติดตั้งสามทาง Ø300*150)"],
    text: "กดเสาเข็ม 22×22×600 มม. STA.2+900 (9 ต้น) และ STA.2+950 (7 ต้น) รวม 16 ต้น (สะสม 789 ต้น) · วางท่อ AC Ø300 มม. STA.1+860–1+885 25 ม. 5 ท่อน (สะสม 1,060 ม.) · ติดตั้งหัว Support รับท่อ AC (งานค้างจากวันก่อน) 5 หัว (สะสม 472 หัว) · ติดตั้งข้อต่อสามทาง Ø300*150 มม. หน้าโรงงานไดม่อนฯ 1 จุด",
    meters: 25, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1g5-09AMZGqfrVafulOm3OCYoFQn-wP_D/view?usp=drivesdk" },

  { date: "19 ก.ย. 2569", month: 9,
    segs: ["STA.0+841-0+850 (วางท่อ ST)", "STA.0+800-0+820 (ติดตั้งหัว Support)"],
    text: "วางท่อ ST Ø300 มม. STA.0+841–0+850 9 ม. 1 ท่อน (สะสม 101 ม.) · ติดตั้งหัว Support รับท่อ AC STA.0+800–0+820 8 หัว (สะสม 480 หัว)",
    meters: 9, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1eEJHm8Bw64_h-Zchp4Y4p6W3NUVnw_Vk/view?usp=drivesdk" },

  { date: "20 ก.ย. 2569", month: 9,
    segs: ["STA.1+500-1+524 (วางท่อ PVC)", "STA.0+705-0+780 (ติดตั้งหัว Support)"],
    text: "วางท่อ PVC Ø300 มม. STA.1+500–1+524 24 ม. 4 ท่อน (สะสม 738 ม.) · ติดตั้งหัว Support รับท่อ AC STA.0+705–0+780 31 หัว (สะสม 511 หัว)",
    meters: 24, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1F-avw3T4o5TMEZV1Jl8LszAAyqunqYqS/view?usp=drivesdk" },

  { date: "21 ก.ย. 2569", month: 9,
    segs: ["STA.0+630-0+700 (ติดตั้งหัว Support)", "STA.3+591-3+594 (วางท่อ PVC)"],
    text: "ติดตั้งหัว Support รับท่อ AC STA.0+630–0+700 41 หัว (สะสม 552 หัว) · วางท่อ PVC Ø300 มม. STA.3+591–3+594 3 ม. 1 ท่อน",
    meters: 3, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1o_TI1We-i7wmxn4oatXq2DSNulNUKHoK/view?usp=drivesdk" },

  { date: "22 ก.ย. 2569", month: 9,
    segs: ["STA.2+844-2+858 (วางท่อ ST)", "STA.2+858-2+870 / STA.3+580-3+586 (วางท่อ PVC)", "STA.0+375-0+470 (ติดตั้งหัว Support)"],
    text: "วางท่อ ST Ø300 มม. STA.2+844–2+858 14 ม. 2 ท่อน (สะสม 115 ม.) · วางท่อ PVC Ø300 มม. STA.2+858–2+870 (12 ม.) และ STA.3+580–3+586 (6 ม.) รวม 18 ม. 3 ท่อน (สะสม 735 ม.) · ติดตั้งหัว Support รับท่อ AC STA.0+375–0+470 40 หัว (สะสม 592 หัว) · ผลิตหัว Support 15 หัว (สะสม 630)",
    meters: 32, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1HMa44KcOUe7gVeJE6RoYCeZbyJ3ceu_q/view?usp=drivesdk" },

  { date: "23 ก.ย. 2569", month: 9,
    segs: ["STA.3+586-3+592 (วางท่อ PVC)", "STA.0+265-0+365 (ติดตั้งหัว Support)"],
    text: "วางท่อ PVC Ø300 มม. STA.3+586–3+592 6 ม. 1 ท่อน · ติดตั้งหัว Support รับท่อ AC STA.0+265–0+365 42 หัว (สะสม 634 หัว) · ผลิตหัว Support 20 หัว (สะสม 650)",
    meters: 6, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1jbJrSArYu2vf-x_2tO5qcAclZgQ2P8PM/view?usp=drivesdk" },

  { date: "24 ก.ย. 2569", month: 9,
    segs: ["STA.3+592-3+610 (วางท่อ PVC)", "STA.0+235-0+265 (ติดตั้งหัว Support)", "STA.0+750-0+775 / STA.0+800-0+810 / STA.0+820-0+830 / STA.1+220-1+230 (วางท่อ AC)"],
    text: "วางท่อ PVC Ø300 มม. STA.3+592–3+610 18 ม. 3 ท่อน (สะสม 753 ม.) · ติดตั้งหัว Support รับท่อ AC STA.0+235–0+265 13 หัว (สะสม 647 หัว) · วางท่อ AC Ø300 มม. 4 ช่วง STA.0+750–0+775 (25ม.) STA.0+800–0+810 (10ม.) STA.0+820–0+830 (10ม.) STA.1+220–1+230 (10ม.) รวม 55 ม. 12 ท่อน (สะสม 1,115 ม.) · ผลิตหัว Support 20 หัว (สะสม 670)",
    meters: 73, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/14bGS9W8QQ1xFt241SSpBdQWV8dUyzcR_/view?usp=drivesdk" },

  { date: "25 ก.ย. 2569", month: 9,
    segs: ["STA.3+610-3+616 (วางท่อ PVC)", "STA.0+775-0+810 (วางท่อ AC)"],
    text: "วางท่อ PVC Ø300 มม. STA.3+610–3+616 6 ม. 1 ท่อน · วางท่อ AC Ø300 มม. STA.0+775–0+810 35 ม. 7 ท่อน (สะสม 1,150 ม.) · ผลิตหัว Support 20 หัว (สะสม 710)",
    meters: 41, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1wHFo4uA2VrpLOZfQ6Eg3Te1nTsywK_xf/view?usp=drivesdk" },

  { date: "26 ก.ย. 2569", month: 9,
    segs: ["ไม่มีการดำเนินงาน (ฝนตกหนัก น้ำท่วม)"],
    text: "ไม่มีการดำเนินงานก่อสร้าง — ฝนตกหนัก (น้ำท่วม)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/12TammNOP80yjPYrFOJFXt65JGYxOwcbl/view?usp=drivesdk" },

  { date: "27 ก.ย. 2569", month: 9,
    segs: ["ไม่มีการดำเนินงาน (ฝนตกหนัก น้ำท่วม)"],
    text: "ไม่มีการดำเนินงานก่อสร้าง — ฝนตกหนัก (น้ำท่วม)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/16uwzMyqLPvlR-d4X1R2VG6pJaMl9mt9X/view?usp=drivesdk" },

  { date: "28 ก.ย. 2569", month: 9,
    segs: ["ไม่มีการดำเนินงาน (ฝนตกหนัก น้ำท่วม)"],
    text: "ไม่มีการดำเนินงานก่อสร้าง — ฝนตกหนัก (น้ำท่วม)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1slZWkMGj0ErdkurxJVo2DR25jZqgRJzW/view?usp=drivesdk" },

  { date: "29 ก.ย. 2569", month: 9,
    segs: ["ไม่มีการดำเนินงานก่อสร้าง (ฝนตกหนัก น้ำท่วมยังไม่ลด)"],
    text: "ไม่มีการดำเนินงานก่อสร้าง — ฝนตกหนัก น้ำท่วมยังไม่ลด · ผลิตหัว Support 20 หัว (สะสม 730)",
    meters: 0, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1UxYoa9_lo3iIOvFYZorgeFXaol8Bb4FC/view?usp=drivesdk" },

  { date: "30 ก.ย. 2569", month: 9,
    segs: ["STA.3+665 (เตรียมหลุมตัดบรรจบ)", "STA.0+615-0+650 (วางท่อ AC)"],
    text: "เตรียมหลุมตัดบรรจบ STA.3+665 · วางท่อ AC Ø300 มม. STA.0+615–0+650 35 ม. 7 ท่อน (สะสม 1,185 ม.)",
    meters: 35, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1WE52ocrnXrqk_S23P4BP65FNIDEB4L4i/view?usp=drivesdk" },

  { date: "1 ต.ค. 2569", month: 10,
    segs: ["STA.1+980 (ต่อบรรจบท่อ AC กับโค้ง ST 45°)"],
    text: "ติดตั้งอุปกรณ์บรรจบท่อ AC Ø300 มม. ต่อเข้ากับโค้ง ST 45° Ø300 มม. และวางท่อ AC Ø300 มม. STA.1+980 8 ม. (ท่อเต็ม 1 ท่อน + ท่อตัด 3 ม.; สะสม 1,193 ม.) · อุปกรณ์: ท่อสั้นหน้าจานปลายเรียบ AC 300 มม. 1 ตัว / ปะเก็นยาง 300 มม. 1 แผ่น / สลักเกลียว 20×90 มม. 12 ตัว",
    meters: 8, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1by9hxlLXhU0zUV3aAnbGymRPgh83ktsj/view?usp=drivesdk" },

  { date: "2 ต.ค. 2569", month: 10,
    segs: ["STA.1+986 (ติดตั้งอุปกรณ์บรรจบท่อ AC กับโค้ง ST 45°)"],
    text: "ติดตั้งอุปกรณ์บรรจบท่อ AC Ø300 มม. ต่อเข้ากับโค้ง ST 45° Ø300 มม. STA.1+986 · ไม่มีการวางท่อเพิ่ม",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1ZcloTjDrYN7_k680-sMkxFTT2fjgcvIi/view?usp=drivesdk" },

  { date: "3 ต.ค. 2569", month: 10,
    segs: ["STA.0+600-0+690 (วางท่อ AC)"],
    text: "วางท่อ AC Ø300 มม. STA.0+600–0+690 90 ม. 18 ท่อน (สะสม 1,283 ม.)",
    meters: 90, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1RHljvHA4zKKZkNIbv51a1aIXsOCNT8wT/view?usp=drivesdk" },

  { date: "4 ต.ค. 2569", month: 10,
    segs: ["ไม่มีการดำเนินการก่อสร้าง"],
    text: "ไม่มีการดำเนินการก่อสร้าง",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1yIRzgWQx5bjojjfJd4ZAqwit-IgQabJt/view?usp=drivesdk" },

  { date: "5 ต.ค. 2569", month: 10,
    segs: ["STA.2+960 (ติดตั้งหัว Support)"],
    text: "ติดตั้งหัว Support รับท่อ AC STA.2+960 5 หัว (สะสม 652 หัว)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1ZKHSQs3ufDv0TyezOLWHd4tJWdidRufC/view?usp=drivesdk" },

  { date: "6 ต.ค. 2569", month: 10,
    segs: ["STA.0+290-0+560 (วางท่อ AC)"],
    text: "วางท่อ AC Ø300 มม. STA.0+290–0+560 150 ม. 30 ท่อน (เว้นช่วงทางเข้า-ออก ท่อ ST ยังไม่ได้วาง; สะสม 1,433 ม.) · ผลิตหัว Support 46 หัว (สะสม 776)",
    meters: 150, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1_40Wo_wWHr5wKO_kQr0DfAHUaEB9S32T/view?usp=drivesdk" },

  { date: "7 ต.ค. 2569", month: 10,
    segs: ["STA.0+230-0+265 (วางท่อ AC)", "STA.2+980 (ติดตั้งหัว Support)", "STA.3+665 (เตรียมหลุมตัดบรรจบ)"],
    text: "วางท่อ AC Ø300 มม. STA.0+230–0+265 35 ม. 7 ท่อน (สะสม 1,468 ม.) · ติดตั้งหัว Support รับท่อ AC STA.2+980 2 หัว (สะสม 654) · เตรียมหลุมตัดบรรจบท่อเดิม PVC Ø300 STA.3+665",
    meters: 35, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1b8J7x18lN0wSxN7kWfOU3Ts86L0_smlV/view?usp=drivesdk" },

  { date: "8 ต.ค. 2569", month: 10,
    segs: ["STA.0+200 (เทคอนกรีตหัว Support)", "STA.3+665 (ตัดบรรจบท่อเดิม PVC 300)"],
    text: "เทคอนกรีตหัว Support Ø300 มม. STA.0+200 19 หัว (งานเทคอนกรีต) · ตัดบรรจบท่อเดิม PVC Ø300 STA.3+665 1 จุด พร้อมอุปกรณ์บรรจบ: โค้ง 45° หน้าจาน 2 ด้าน Ø300 2 ตัว / ประตูน้ำใต้ดิน Ø300 1 ตัว / ปะเก็นยาง 3 แผ่น / น็อต 20×90 มม. 36 ตัว",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/14njxJgxrEomGoFg_aQepP59T7XUZgoyh/view?usp=drivesdk" },

  { date: "9 ต.ค. 2569", month: 10,
    segs: ["STA.3+150-3+157.5 (วางท่อ PVC)", "STA.3+157.5-3+166.5 (วางท่อ ST)", "STA.0+120-0+172 (เทคอนกรีตหัว Support)"],
    text: "วางท่อ PVC Ø300 มม. STA.3+150–3+157.5 7.50 ม. (ท่อเต็ม 1 + ท่อตัด 1.50 ม.; สะสม 748.5 ม.) · วางท่อ ST Ø300 มม. STA.3+157.5–3+166.5 9 ม. (ท่อเต็ม 1 + ท่อตัด 3 ม.; สะสม 124 ม.) · เทคอนกรีตหัว Support STA.0+120–0+172 21 หัว",
    meters: 16.5, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1Q7Gv-JpshyemBsbw4gtJX-_zlmnXU8Mk/view?usp=drivesdk" },

  { date: "10 ต.ค. 2569", month: 10,
    segs: ["STA.3+157.5-3+170 (วางท่อ PVC)", "STA.0-050-0+000 (ติดตั้งหัว Support พร้อมเทคอนกรีต)"],
    text: "วางท่อ PVC Ø300 มม. 10.50 ม. (ท่อเต็ม 1 + ท่อตัด 4.50 ม.; สะสม 759 ม.) · ติดตั้งหัว Support พร้อมเทคอนกรีต STA.0-050–0+000 17 หัว (สะสม 671)",
    meters: 10.5, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1X7k661VXT1DFCFe-spsf2tbZUSpvK81F/view?usp=drivesdk" },

  { date: "11 ต.ค. 2569", month: 10,
    segs: ["STA.3+170-3+182 (วางท่อ ST)", "STA.3+182-3+189.5 (วางท่อ PVC)", "STA.0+010-0+100 (ติดตั้งหัว Support พร้อมเทคอนกรีต)"],
    text: "วางท่อ ST Ø300 มม. STA.3+170–3+182 12 ม. 2 ท่อน (สะสม 136 ม.) · วางท่อ PVC Ø300 มม. STA.3+182–3+189.5 7.50 ม. (สะสม 766.5 ม.) · ติดตั้งหัว Support พร้อมเทคอนกรีต STA.0+010–0+100 41 หัว (สะสม 712)",
    meters: 19.5, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1GF9NNHeoWqSR89pwyLiXTVUxYyXhhelh/view?usp=drivesdk" },

  { date: "12 ต.ค. 2569", month: 10,
    segs: ["STA.3+290 (โค้ง ST 22.5° ใต้ดิน หลบอุปสรรค SO-1)"],
    text: "ติดตั้งโค้ง 22.5° ST Ø300 มม. ใต้ดิน หลบอุปสรรค SO-1 STA.3+290 1 แห่ง · อุปกรณ์ที่ใช้: โค้ง 22.5° Ø300 4 ตัว / ท่อ ST Ø300 ใต้ดิน 2 ม. / หน้าแปลน ST 10 แผ่น / ท่อสั้นหน้าจานปากระฆัง 2 ตัว / ปะเก็นยาง 6 แผ่น / น็อต 20×90 มม. 72 ตัว",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1Ky-mwgiOg6XqGvchCH2QO5xqxjJtmZLf/view?usp=drivesdk" },

  { date: "13 ต.ค. 2569", month: 10,
    segs: ["STA.3+290 (วางท่อ PVC)"],
    text: "วางท่อ PVC Ø300 มม. STA.3+290 7.20 ม. (ท่อเต็ม 1 + ท่อตัด 1.20 ม.; สะสม 773.7 ม.)",
    meters: 7.2, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1MACdGCKrbKJjmfVd8BM0N-Z_3VXLxbZI/view?usp=drivesdk" },

  { date: "14 ต.ค. 2569", month: 10,
    segs: ["STA.0-050-0+020 (วางท่อ AC)"],
    text: "วางท่อ AC Ø300 มม. STA.0-050–0+020 60 ม. 12 ท่อน (สะสม 1,528 ม.)",
    meters: 60, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1kS9l_EE1vBf2MgXtljwTkr-_KRw9nkjM/view?usp=drivesdk" },

  { date: "15 ต.ค. 2569", month: 10,
    segs: ["STA.0+020-0+110 (วางท่อ AC)", "STA.2+500 (โค้ง ST 45° บรรจบท่อ AC)"],
    text: "วางท่อ AC Ø300 มม. STA.0+020–0+110 75 ม. 15 ท่อน (สะสม 1,603 ม.) · ติดตั้งโค้ง ST 45° Ø300 มม. บรรจบท่อ AC STA.2+500",
    meters: 75, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1qcr6QEJXIOGqCfC9uB_YXvSaq9AzsMJ6/view?usp=drivesdk" },

  { date: "16 ต.ค. 2569", month: 10,
    segs: ["STA.2+520-2+532 (วางท่อ PVC)", "STA.2+514 (วางท่อ ST)"],
    text: "วางท่อ PVC Ø300 มม. STA.2+520–2+532 12 ม. (สะสม 785.7 ม.) · วางท่อ ST Ø300 มม. STA.2+514 6 ม. (สะสม 142 ม.)",
    meters: 18, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1ep7ptv2LtFvjvTRiVp3bpgdUmnEI7hzj/view?usp=drivesdk" },

  { date: "17 ต.ค. 2569", month: 10,
    segs: ["STA.0+120-0+180 (วางท่อ AC)", "STA.2+490 (วางท่อ ST)", "STA.3+210 (กดเสาเข็มแท่นรับโค้ง 45°)"],
    text: "วางท่อ AC Ø300 มม. STA.0+120–0+180 60 ม. 12 ท่อน (สะสม 1,663 ม.) · วางท่อ ST Ø300 มม. STA.2+490 6 ม. (สะสม 148 ม.) · กดเสาเข็มทำแท่นรับโค้ง 45° ศก.300 มม. 4 จุด STA.3+210 (งานอุปกรณ์ — ยอดเสาเข็มสะสมตามแบบฟอร์มยังคง 789/12 ต้น)",
    meters: 66, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1GSnuDo8U3Ln3tdA41D_XLte9M5UDQ47o/view?usp=drivesdk" },

  { date: "18 ต.ค. 2569", month: 10,
    segs: ["STA.3+210 (เทคอนกรีตแท่นรับโค้ง 45°)"],
    text: "เทคอนกรีตแท่นรับโค้ง 45° ศก.300 มม. 4 จุด STA.3+210",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/18jv1l5x9mA9zanHYyHOdnY27lmDkQTc-/view?usp=drivesdk" },

  { date: "19 ต.ค. 2569", month: 10,
    segs: ["STA.3+020 (ติดตั้งสามทาง BLOW OFF)", "STA.0+350 (ขุดดินเตรียมกด Sheet Pile บ่อดิน)"],
    text: "ติดตั้งสามทาง BLOW OFF 300×150 มม. 1 จุด STA.3+020 · ขุดดินเตรียมกด Sheet Pile บ่อดิน STA.0+350 · แผนวันที่ 20 ต.ค.: ปล่อยน้ำเข้าท่อเพื่อทดสอบน้ำ STA.3+020–3+665 และกด Sheet Pile บ่อดิน STA.0+350",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1T3UfmZMuH5ONiIfDx-ZkaRKV65Gd5vN-/view?usp=drivesdk" },
  { date: "20 ต.ค. 2569", month: 10,
    segs: ["STA.2+860-2+872 (วางท่อ PVC)", "STA.0+350 (กด Sheet Pile บ่อดิน)", "STA.3+020-3+665 (ปล่อยน้ำเข้าท่อเพื่อเทสน้ำ)"],
    text: "วางท่อ PVC Ø300 มม. STA.2+860–2+872 12 ม. (สะสม 797.7 ม.) · กด Sheet Pile บ่อดิน STA.0+350 · ปล่อยน้ำเข้าท่อเพื่อเทสน้ำ STA.3+020–3+665",
    meters: 12, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1qbGdGY0LtLcO8vs066E5Js3cHGFHbLi1/view?usp=drivesdk" },

  { date: "21 ต.ค. 2569", month: 10,
    segs: ["STA.2+872 (ติดตั้งโค้ง ST 45°)", "STA.3+020-3+665 (เทสน้ำ)", "STA.0+350 (กด Sheet Pile บ่อดิน)"],
    text: "ติดตั้งโค้ง ST 45° Ø300 มม. บนดิน STA.2+872 · เทสน้ำ STA.3+020–3+665 · กด Sheet Pile บ่อดิน STA.0+350",
    meters: 0, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/189JTPEsGTdGTF61r87TUKI3CxYqctz5X/view?usp=drivesdk" },

  { date: "22 ต.ค. 2569", month: 10,
    segs: ["STA.0+350 (กด Sheet Pile บ่อดิน)", "STA.3+020-3+665 (เทสน้ำ แก้ไขจุดรั่ว SO-1)"],
    text: "กด Sheet Pile บ่อดิน STA.0+350 · เทสน้ำ แก้ไขจุดรั่ว SO-1 STA.3+020–3+665",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1Fxl9f1US6RsYUnP75-Ii9EePQFMYz3bg/view?usp=drivesdk" },

  { date: "23 ต.ค. 2569", month: 10,
    segs: ["STA.0+350 (ติดตั้ง Bracing บ่อดิน)", "STA.3+020-3+665 (เทสน้ำ)", "STA.3+290 (ติดตั้งหัวดับเพลิง Ø150)"],
    text: "ติดตั้ง Bracing บ่อดิน STA.0+350 · เทสน้ำ STA.3+020–3+665 · ติดตั้งหัวดับเพลิง Ø150 มม. STA.3+290 · แผน 24 ต.ค.: ใส่คลอรีนล้างท่อฆ่าเชื้อโรค STA.3+020–3+665 และติดตั้ง Bracing บ่อดิน",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1cXmSbP95ygyI68KUPZv8PJfj_3FHu2Sq/view?usp=drivesdk" },

  { date: "24 ต.ค. 2569", month: 10,
    segs: ["STA.0+350 (ติดตั้ง Bracing บ่อดิน)", "วางท่อ ST ใต้ดิน 14 ม. (ตำแหน่ง STA รอไขว้ต้นฉบับ)", "ติดตั้งโค้ง ST 45° 3 จุด (STA.2+490 / 0-050 ตาม OCR)"],
    text: "วางท่อ ST Ø300 มม. ใต้ดิน 14 ม. (สะสม 162 ม.) · ติดตั้งโค้ง ST 45° Ø300 มม. 3 จุด · ติดตั้ง Bracing บ่อดิน STA.0+350",
    meters: 14, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/12zOHXqW1yrO9ISc9uMNdPDMup1EELGsB/view?usp=drivesdk" },

  { date: "25 ต.ค. 2569", month: 10,
    segs: ["STA.0-025 (วางท่อ PVC)", "STA.0-025 (ติดตั้ง SO-1 45° แนวดิ่ง)", "STA.0+350 (ติดตั้ง Bracing บ่อดิน)"],
    text: "วางท่อ PVC Ø300 มม. 18 ม. STA.0−025 (สะสม 815.7 ม.) · ติดตั้ง SO-1 45° Ø300 มม. แนวดิ่ง 1 จุด STA.0−025 · ติดตั้ง Bracing บ่อดิน STA.0+350",
    meters: 18, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1fd4HcqOAFXPTmo6NGcd-9p5oKpr5q_0q/view?usp=drivesdk" },

  { date: "26 ต.ค. 2569", month: 10,
    segs: ["STA.2+150 (ติดตั้งโค้ง 45°)"],
    text: "ติดตั้งโค้ง 45° Ø300 มม. บนดิน 1 จุด STA.2+150 · แผน 27 ต.ค.: ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน 1 STA.0+350",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1lfrUffS5D_amyFgGl5Q14_tBVYksu_Xh/view?usp=drivesdk" },

  { date: "27 ต.ค. 2569", month: 10,
    segs: ["STA.0+350 (ขุดสำรวจแนวเสาเข็มในถนน กรมทางหลวง)"],
    text: "ขุดสำรวจหาแนวเสาเข็มในถนนของกรมทางหลวง STA.0+350 · เตรียมติดตั้งรางดินท่อปลอก 600 มม. · แผน 28 ต.ค.: ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน 1 STA.0+350, ติดตั้งหัวดับเพลิง ศก.150 มม. 1 จุด STA.3+300",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1uGjWNQSez5LEgBvsoD6pmEAggOjzFyK9/view?usp=drivesdk" },

  { date: "28 ต.ค. 2569", month: 10,
    segs: ["STA.3+300 (ติดตั้งหัวดับเพลิง)", "STA.0+350 (เตรียมรางดินท่อปลอก 600 มม.)"],
    text: "ติดตั้งหัวดับเพลิง ศก.150 มม. 1 จุด STA.3+300 · เตรียมติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน STA.0+350 · แผน 29 ต.ค.: ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน 1 STA.0+350",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/14MV4ZS_7JuTF2614Krh6R1CsZd9MCy8y/view?usp=drivesdk" },

  { date: "29 ต.ค. 2569", month: 10,
    segs: ["STA.0+350 (เตรียมรางดินท่อปลอก 600 มม.)"],
    text: "เตรียมติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน STA.0+350 · แผน 30 ต.ค.: ติดตั้งรางดินท่อปลอก 600 มม. STA.0+350, วางท่อ ST Ø300 บนดิน (บน Support) STA.2+730, ตีเส้นตัดแนวร่องเตรียมวางท่อ ST Ø300 ในถนน STA.1+950",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1zHRPSgXCN5Z75YiSW0pnou_EXCgiqrap/view?usp=drivesdk" },

  { date: "30 ต.ค. 2569", month: 10,
    segs: ["STA.2+730 (วางท่อ ST บนดิน บน Support)", "STA.0+350 (ติดตั้งรางดินท่อปลอก 600 มม.)", "STA.1+950 (ตีเส้นตัดแนวร่องเตรียมวางท่อ ST)"],
    text: "วางท่อ ST Ø300 มม. บนดิน บน Support STA.2+730 ยาว 4 ม. (สะสม 166 ม.) · ท่อปลอก ST Ø600 มม. ส่งหน้างาน 81 ม. (27 ท่อน × 3 ม./ท่อน — ส่งมอบวัสดุ ยังไม่ติดตั้ง สะสม ST Ø600 = 0) · ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน STA.0+350 · ตีเส้นตัดแนวร่องเตรียมวางท่อ ST ในถนน STA.1+950",
    meters: 4, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1lB5u_e-IU7No2T6k5SlRfKMyMv8_O4A6/view?usp=drivesdk" },

  { date: "31 ต.ค. 2569", month: 10,
    segs: ["STA.1+950–1+962 (วางท่อ ST ใต้ดิน ในถนน)", "STA.0+350 (กดเสาเข็มไม้ยูคาฯ รับพื้น Lean Concrete บ่อดิน)"],
    text: "วางท่อ ST Ø300 มม. ใต้ดิน ในถนน STA.1+950 ถึง 1+962 ยาว 12 ม. (2 ท่อน; สะสม 178 ม.) · กดเสาเข็มไม้ยูคาลิปตัสรับพื้น Lean Concrete บ่อดิน STA.0+350",
    meters: 12, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/14OZtobWZab0-GBj5_Uhj3CgeDHOad2zp/view?usp=drivesdk" },

  { date: "1 พ.ย. 2569", month: 11,
    segs: ["STA.0+000 (กดเสาเข็ม 22×22×600 ซม. 10 ต้น)", "STA.0+350 (กดเสาเข็มไม้ยูคาฯ พร้อมเท Lean Concrete)"],
    text: "กดเสาเข็ม 22×22×600 ซม. 10 ต้น STA.0+000 รับแท่นคอนกรีต ซอยเกาแสน (สะสม 799 ต้น) · กดเสาเข็มไม้ยูคาฯ พร้อมเท Lean Concrete บ่อดิน STA.0+350",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1OEW94AYkOvmDa4V7KzS3VWTc95R-awqi/view?usp=drivesdk" },

  { date: "2 พ.ย. 2569", month: 11,
    segs: ["STA.0+350 (กดเสาเข็มไม้ยูคาฯ พร้อมเท Lean Concrete ครั้งแรก)", "STA.1+950 (ติดตั้งโค้ง 45° ST บนดิน บรรจบท่อ AC)"],
    text: "กดเสาเข็มไม้ยูคาฯ พร้อมเท Lean Concrete ครั้งแรก บ่อดิน 1 STA.0+350 · ติดตั้งโค้ง 45° ST Ø300 มม. บนดิน บรรจบเข้าท่อ AC STA.1+950",
    meters: 0, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/1aizMtZ5a_iUG5jx8bbTvzLmgnURB6ufj/view?usp=drivesdk" },

  { date: "3 พ.ย. 2569", month: 11,
    segs: ["STA.0+350 (กดเสาเข็มไม้ยูคาฯ พร้อมเท Lean Concrete ครั้งหลัง)", "STA.1+950 (ติดตั้งโค้ง 45° ST บนดิน บรรจบท่อ AC)"],
    text: "กดเสาเข็มไม้ยูคาฯ พร้อมเท Lean Concrete ครั้งหลัง บ่อดิน 1 STA.0+350 · ติดตั้งโค้ง 45° ST Ø300 มม. บนดิน บรรจบเข้าท่อ AC STA.1+950",
    meters: 0, unconfirmed: true, reportUrl: "https://drive.google.com/file/d/15cO2dMHP_ZggVbljJn7yuO2xSQAM8nKW/view?usp=drivesdk" },

  { date: "4 พ.ย. 2569", month: 11,
    segs: ["STA.0+350 (ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน 1)", "STA.1+040 (ขุดสำรวจหน้างานบ่อดิน 2)", "STA.0+000 (เข้าแบบแท่นรับสามทางและประตูน้ำ)"],
    text: "ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน 1 STA.0+350 · ขุดสำรวจหน้างานบ่อดิน 2 STA.1+040 · เข้าแบบแท่นรับสามทางและประตูน้ำ STA.0+000 · แผน 5 พ.ย.: ติดตั้งรางดินท่อปลอก 600 มม. บ่อดิน 1, ขุดสำรวจบ่อดิน 2, เทคอนกรีตแท่นรับสามทางและประตูน้ำ STA.0+000, ปรับระดับเตรียมซ่อมผิวทางเท้า STA.3+570",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/13XboX3ZSFuXsmdO3j6GrYY44X1pMIGab/view?usp=drivesdk" },

  { date: "5 พ.ย. 2569", month: 11,
    segs: ["STA.0+350 (ติดตั้งรางดันท่อปลอก 600 มม. บ่อดัน 1)", "STA.1+040 (ขุดสำรวจหน้างานบ่อดัน 2)", "STA.0+000 (เทคอนกรีตรับสามทางและประตูน้ำ)", "STA.3+570 (ลอกดินปรับระดับปูกระเบื้องทางเท้า)", "STA.3+290 (เทแท่นรับหัวดับเพลิง 150 มม.)"],
    text: "ติดตั้งรางดันท่อปลอก 600 มม. บ่อดัน 1 STA.0+350 · ขุดสำรวจหน้างานบ่อดัน 2 STA.1+040 · เทคอนกรีตรับสามทางและประตูน้ำ STA.0+000 · ลอกดินปรับระดับปูกระเบื้องทางเท้า STA.3+570 · เทแท่นรับหัวดับเพลิง 150 มม. STA.3+290 · แผน 6 พ.ย.: ดันท่อปลอก 600 มม. บ่อดัน 1, ขุดสำรวจบ่อดัน 2, วางท่อ ST 300 มม. 9 ม. STA.1+550, ปรับระดับเตรียมซ่อมผิวทางเท้า STA.3+570",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1tPTGmkf9v-io5QQDJjtnd5YIhZHa2wYz/view?usp=drivesdk" },

  { date: "6 พ.ย. 2569", month: 11,
    segs: ["STA.0+350 (ดันท่อปลอก 600 มม. บ่อดัน 1 ยาว 12 ม. 4 ท่อน)", "STA.1+040 (รับ Sheet Pile บ่อดัน 2)", "STA.1+550 (วางท่อ ST Ø300 มม. 9 ม.)", "STA.3+570 (ลอกดินปรับระดับพร้อมปูกระเบื้องทางเท้า 10 ตร.ม.)"],
    text: "ดันท่อปลอก 600 มม. บ่อดัน 1 STA.0+350 ยาว 12 ม. 4 ท่อน (3 ม./ท่อน; สะสมท่อปลอก 12 ม.) — ติดปัญหาดันไปกลางถนนติดแนวเสาเข็มถนน · รับ Sheet Pile บ่อดัน 2 STA.1+040 · วางท่อ ST Ø300 มม. STA.1+550 ยาว 9 ม. (ท่อเต็ม 1 ท่อน + ท่อตัด 3 ม.; สะสม 187 ม.) · ลอกดินปรับระดับพร้อมปูกระเบื้องทางเท้า STA.3+570 10 ตร.ม. · แผน 7 พ.ย.: ถอนท่อปลอก 600 มม. บ่อดัน 1 ที่ติดเสาเข็มถนน, กด Sheet Pile บ่อดัน 2, ติดตั้งโค้ง ST 45° Ø300 มม. STA.1+560, ปรับระดับเตรียมซ่อมผิวทางเท้า STA.3+570, ติดตั้งอุปกรณ์ปล่อยน้ำเข้าเส้นท่อ",
    meters: 9, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/15jVQYiLX0ivgd9zwSqbTOmt-fnExQChp/view?usp=drivesdk" },

  { date: "7 พ.ย. 2569", month: 11,
    segs: ["STA.0+350 (ถอนท่อปลอก 600 มม. บ่อดัน 1 — ติดปัญหาดันไปกลางถนนติดแนวเสาเข็มถนน)", "STA.1+040 (ขุดสำรวจบ่อดัน 2)", "STA.3+570 (ปูกระเบื้องทางเท้า 17.44 ตร.ม.)", "STA.1+950 / 1+560 (บรรจบท่อโค้ง ST 45° 300 มม.)", "STA.2+520 (ซ่อมชั่วคราวหินคลุก 6 ตร.ม.)"],
    text: "ถอนท่อปลอก 600 มม. บ่อดัน 1 STA.0+350 ติดปัญหาดันไปกลางถนนติดแนวเสาเข็มถนน · ขุดสำรวจบ่อดัน 2 STA.1+040 · ปูกระเบื้องทางเท้า STA.3+570 17.44 ตร.ม. · บรรจบท่อโค้ง ST 45° 300 มม. STA.1+950, 1+560 · ซ่อมชั่วคราวหินคลุก STA.2+520 6 ตร.ม. · แผน 8 พ.ย.: วางท่อ ST 300 มม. 10 ม. STA.1+520",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1kmb5UENGeujsxIe7m4xhjmf60SQWqpGm/view?usp=drivesdk" },

  { date: "8 พ.ย. 2569", month: 11,
    segs: ["STA.1+520 (วางท่อ ST Ø300 มม. 10 ม.)"],
    text: "วางท่อ ST Ø300 มม. ใต้ดิน STA.1+520 ยาว 10 ม. (ท่อเต็ม 1 ท่อน 6 ม. + ท่อตัด 4 ม.; สะสม 197 ม.) · แผน 9 พ.ย.: วางท่อ ST 300 มม. 12 ม. STA.2+750, แก้ไขท่อปลอก 600 มม. ที่ดันติดเข็มคอนกรีต STA.0+350",
    meters: 10, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1vkPYxfWA1ibJEflhNGsBzzb_FovWgBPT/view?usp=drivesdk" },

  { date: "9 พ.ย. 2569", month: 11,
    segs: ["STA.2+750 (วางท่อ ST Ø300 มม. 12 ม.)"],
    text: "วางท่อ ST Ø300 มม. ใต้ดิน STA.2+750 ยาว 12 ม. (ท่อเต็ม 2 ท่อน; สะสม 209 ม.) · แผน 10 พ.ย.: วางท่อ PVC 300 มม. 30 ม. STA.1+150, เอาดินออกจากท่อปลอก 600 มม. เพื่อสำรวจหาอุปสรรค STA.0+350, วางท่อ ST 300 มม. 6 ม. STA.2+750",
    meters: 12, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1MCk1YvZia4D-3zi_YOHxZa4DaWg9euH9/view?usp=drivesdk" },

  { date: "10 พ.ย. 2569", month: 11,
    segs: ["STA.2+750 (วางท่อ ST Ø300 มม. 7.60 ม.)", "STA.1+150 (วางท่อ PVC Ø300 มม. 42 ม.)", "STA.0+350 (ล้วงดินออกจากท่อปลอกบ่อดัน 1)", "STA.0+120 (กดเสาเข็ม 22×22×600 รับแท่นสามทางและประตูน้ำ 3 ต้น)"],
    text: "วางท่อ ST Ø300 มม. STA.2+750 ยาว 7.60 ม. (ท่อเต็ม 1 ท่อน + ท่อตัด 1.60 ม.; สะสม 216.60 ม.) · วางท่อ PVC Ø300 มม. STA.1+150 ยาว 42 ม. (ท่อเต็ม 7 ท่อน × 6 ม.; สะสม 857.7 ม.) · ล้วงดินออกจากท่อปลอกบ่อดัน 1 STA.0+350 · กดเสาเข็ม 22×22×600 รับแท่นสามทางและประตูน้ำ STA.0+120 จำนวน 3 ต้น (สะสม 802) · แผน 11 พ.ย.: กด Sheet Pile บ่อดัน 2 STA.1+040, เอาดินออกจากท่อปลอก STA.0+350, เทคอนกรีตแท่นรับสามทางและประตูน้ำ STA.0+120",
    meters: 49.6, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1QakiHWNrq2_AYEHjI2xfWoUlkZ_6sMxw/view?usp=drivesdk" },

  { date: "11 พ.ย. 2569", month: 11,
    segs: ["STA.0+000 (ติดตั้งสามทางและชุดโค้ง ซอยเก้าแสน)", "STA.2+750 (ซ่อมชั่วคราวหินคลุก)", "STA.0+350 (ล้วงดินออกจากท่อปลอกบ่อดัน 1 — พบคอนกรีตขวางอยู่)"],
    text: "ติดตั้งสามทางและชุดโค้ง ซอยเก้าแสน STA.0+000 · ซ่อมชั่วคราวหินคลุก STA.2+750 · ล้วงดินออกจากท่อปลอกบ่อดัน 1 STA.0+350 พบคอนกรีตขวางอยู่ · แผน 12 พ.ย.: กด Sheet Pile บ่อดัน 2 STA.1+040, สกัดคอนกรีตที่ขวางท่อปลอกออก บ่อดัน 1 STA.0+350, เทคอนกรีตแท่นรับสามทางและประตูน้ำ STA.0+120",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/14__EDyYzKAMeJGxwBcaC60PuR549nrCX/view?usp=drivesdk" },

  { date: "12 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (กด Sheet Pile บ่อดัน 2)","STA.2+760 (วางท่อ ST Ø300 มม. 6 ม. ทางเข้า-ออก)"],
    text: "กด Sheet Pile บ่อดัน 2 STA.1+040 · วางท่อ ST Ø300 มม. ทางเข้า-ออก STA.2+760 ยาว 6 ม. (ท่อเต็ม 1 ท่อน; สะสม 222.60 ม.)",
    meters: 6, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1bkLaZW7X_MmmCzen6S1ANTpnbrk-7_vu/view?usp=drivesdk" },

  { date: "13 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (กด Sheet Pile บ่อดัน 2)","STA.0+350 (ย้ายตำแหน่งรางดินท่อปลอก 600 มม. ใหม่ บ่อดัน 1)","STA.1+930 (แก้ข้อต่อท่อ AC 300 มม. รั่ว)"],
    text: "กด Sheet Pile บ่อดัน 2 STA.1+040 · ย้ายตำแหน่งรางดินท่อปลอก 600 มม. ใหม่ บ่อดัน 1 STA.0+350 · แก้ข้อต่อท่อ AC 300 มม. รั่ว STA.1+930 · ไม่มีงานวางท่อ (ยอดสะสม ST 222.60 คงเดิม)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1MzzAP7Wpu2Drbb5PMjoOmfDph8X7opSY/view?usp=drivesdk" },

  { date: "14 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ติดตั้ง Bracing ค้ำยัน บ่อดัน 2)","STA.0+350 (ย้ายตำแหน่งรางดินท่อปลอก 600 มม. ใหม่ บ่อดัน 1)","STA.1+930 (แก้ข้อต่อท่อ AC 300 มม. รั่ว)","STA.0+000 (วางท่อ ST Ø300 มม. 6 ม. ซอยเก้าแสน)"],
    text: "ติดตั้ง Bracing ค้ำยัน บ่อดัน 2 STA.1+040 · ย้ายรางดินท่อปลอก 600 มม. บ่อดัน 1 STA.0+350 · แก้ข้อต่อท่อ AC รั่ว STA.1+930 · วางท่อ ST Ø300 มม. ในถนนทางเข้า-ออก ซอยเก้าแสน STA.0+000 ยาว 6 ม. (ท่อเต็ม 1 ท่อน; สะสม 228.60 ม.)",
    meters: 6, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/16G5TK3Xu-01kIZzPN6yOjXAHxvLAuZUG/view?usp=drivesdk" },

  { date: "15 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ติดตั้ง Bracing ค้ำยัน บ่อดัน 2)","STA.0+350 (ย้ายตำแหน่งรางดินท่อปลอก 600 มม. ใหม่ บ่อดัน 1)","STA.3+550 (ปูกระเบื้องทางเท้า)"],
    text: "ติดตั้ง Bracing ค้ำยัน บ่อดัน 2 STA.1+040 · ย้ายรางดินท่อปลอก 600 มม. บ่อดัน 1 STA.0+350 · ปูกระเบื้องทางเท้า STA.3+550 · ไม่มีงานวางท่อ (ST สะสม 228.60 คงเดิม)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1jrJdhlUi08urUhI_ggW8X5RO1KvGAtQ_/view?usp=drivesdk" },

  { date: "16 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ติดตั้ง Bracing ค้ำยัน บ่อดัน 2)","STA.0+350 (ทดลองดันท่อ GI 4 นิ้ว — สรุปติดอุปสรรคที่ตำแหน่งเดิม 12 ม.)","STA.3+550 (ปูกระเบื้องทางเท้า 17.92 ตร.ม.)","STA.2+900 (วางท่อ AC Ø300 มม. 10 ม.)"],
    text: "ติดตั้ง Bracing ค้ำยัน บ่อดัน 2 STA.1+040 · ทดลองดันท่อ GI 4 นิ้ว (ทดสอบว่าท่อปลอกติดอุปสรรคหรือไม่) บ่อดัน 1 STA.0+350 สรุปติดที่ตำแหน่งเดิมที่ 12 ม. · ปูกระเบื้องทางเท้า 17.92 ตร.ม. STA.3+550 · วางท่อ AC Ø300 มม. STA.2+900 ยาว 10 ม. (2 ท่อน; สะสม 1,673 ม.) · เสาเข็ม/Support ไม่เพิ่ม",
    meters: 10, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/14AhEsYN-sxwUN4LVWHFGaHxdHwDHcpdW/view?usp=drivesdk" },

  { date: "17 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ติดตั้ง Bracing ค้ำยัน บ่อดัน 2)","STA.0+350 (ดึงท่อ GI 4 นิ้วออก)","STA.1+180 (วางท่อ PVC Ø300 มม. 12 ม.)","STA.1+168 (วางท่อ ST Ø300 มม. 11 ม.)","STA.3+450 (ปูกระเบื้องทางเท้า 27.68 ตร.ม.)","STA.0+000 / STA.1+850 (เทสน้ำ)"],
    text: "ติดตั้ง Bracing บ่อดัน 2 STA.1+040 · ดึงท่อ GI 4 นิ้วออก STA.0+350 · วางท่อ PVC Ø300 มม. STA.1+180 ยาว 12 ม. (ท่อเต็ม 2 ท่อน; สะสม 869.7 ม.) · วางท่อ ST Ø300 มม. STA.1+168 ยาว 11 ม. (ท่อเต็ม 1 ท่อน + ท่อตัด 5 ม.; สะสม 239.60 ม.) · ปูกระเบื้องทางเท้า 27.68 ตร.ม. STA.3+450 · เทสน้ำ ซอยเก้าแสน STA.0+000 และ STA.1+850",
    meters: 23, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1u_nggcvhDV4_766te6A-2QSUO5s4Hnx9/view?usp=drivesdk" },

  { date: "18 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ติดตั้ง Bracing ค้ำยัน บ่อดัน 2)","STA.0+350 (สกัดคอนกรีตที่ติดท่อปลอก บ่อดัน 1)","STA.1+180 (วางท่อ ST Ø300 มม. 12 ม.)","STA.3+450 (ปูกระเบื้องทางเท้า 30 ตร.ม.)","STA.0+000 / STA.2+090 (เทสน้ำ / เทสน้ำแก้ท่อรั่ว)"],
    text: "ติดตั้ง Bracing บ่อดัน 2 STA.1+040 · สกัดคอนกรีตที่ติดท่อปลอก บ่อดัน 1 STA.0+350 · วางท่อ ST Ø300 มม. STA.1+180 ยาว 12 ม. (ท่อเต็ม 2 ท่อน; สะสม 251.60 ม.) · ปูกระเบื้องทางเท้า 30 ตร.ม. STA.3+450 · เทสน้ำ ซอยเก้าแสน STA.0+000 · เทสน้ำแก้ท่อรั่ว STA.2+090",
    meters: 12, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1P5hHOfneKJTU_gogsYqTGMOgNKL8qrzy/view?usp=drivesdk" },

  { date: "19 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ติดตั้งรางดิน/ทดลองดันท่อ GI 4 นิ้ว บ่อดัน 2)","STA.0+350 (สกัดคอนกรีตออกจากท่อปลอก บ่อดัน 1)","STA.1+160 (ติดตั้งโค้ง ST 45° Ø300 มม. บรรจบท่อ AC)","STA.3+400 (ปูกระเบื้องทางเท้า 31.20 ตร.ม.)","STA.0+000 / STA.2+090 (เทสน้ำ)"],
    text: "ติดตั้งรางดิน/ทดลองดันท่อ GI 4 นิ้ว บ่อดัน 2 STA.1+040 · สกัดคอนกรีตออกจากท่อปลอก บ่อดัน 1 STA.0+350 · ติดตั้งโค้ง ST 45° Ø300 มม. บรรจบท่อ AC STA.1+160 · ปูกระเบื้องทางเท้า 31.20 ตร.ม. STA.3+400 · เทสน้ำ ซอยเก้าแสน STA.0+000 และแก้ท่อรั่ว STA.2+090",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1dh_t0IyvmKCpZBh6seKIL_SsAbQOvypI/view?usp=drivesdk" },

  { date: "20 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ติดตั้งรางดิน GI 4 นิ้ว บ่อดัน 2)","STA.1+650 (ติดตั้งโค้ง ST 45° Ø300 มม. บรรจบท่อ AC)","STA.3+400 (ปูกระเบื้องทางเท้า 32.96 ตร.ม.)","STA.2+750 (ซ่อมผิวชั่วคราวคอนกรีต 5 ซม.)","STA.0+000 / STA.2+090 (เทสน้ำ)"],
    text: "ติดตั้งรางดินท่อ GI 4 นิ้ว บ่อดัน 2 STA.1+040 · ติดตั้งโค้ง ST 45° Ø300 มม. บรรจบท่อ AC STA.1+650 (งานอุปกรณ์) · ปูกระเบื้องทางเท้า 32.96 ตร.ม. STA.3+400 · ซ่อมผิวชั่วคราวคอนกรีต 5 ซม. STA.2+750 · เทสน้ำ STA.0+000 และแก้ท่อรั่ว STA.2+090 · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1bNPtMvUtYq7jZQS5-lmiYfW1ksvpWRcI/view?usp=drivesdk" },

  { date: "21 พ.ย. 2569", month: 11,
    segs: ["STA.1+040 (ดันท่อ GI 4 นิ้ว บ่อดัน 2 — สรุปติดตำแหน่งเดิม)","STA.3+400 (ปูกระเบื้องทางเท้า)","STA.2+750 (ขุดสำรวจหาแนวท่อเดิม)","STA.1+750 / STA.0+000 (ปล่อยน้ำเข้าท่อเพื่อเทสน้ำ / เทสน้ำ)"],
    text: "ดันท่อ GI 4 นิ้ว บ่อดัน 2 STA.1+040 สรุปติดตำแหน่งเดิม · ปูกระเบื้องทางเท้า STA.3+400 · ขุดสำรวจหาแนวท่อเดิม STA.2+750 · ปล่อยน้ำเข้าท่อเพื่อเทสน้ำ STA.1+750 · เทสน้ำ STA.0+000 · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1BfMSDuVsWefdAYU5RSm8zHt0HX6h6IAW/view?usp=drivesdk" },

  { date: "22 พ.ย. 2569", month: 11,
    segs: ["ไม่มีการดำเนินงาน"],
    text: "ไม่มีการดำเนินงาน (ยอดสะสมทุกรายการคงเดิมตามแบบฟอร์ม)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/16MlgpcaetdxJgC7eU3ADaWIh-Ahef7Qk/view?usp=drivesdk" },

  { date: "23 พ.ย. 2569", month: 11,
    segs: ["STA.3+650 (ปูกระเบื้องทางเท้า 31.36 ตร.ม.)","STA.1+150 / STA.1+850 (เทสน้ำ)","STA.0+350 (รอถอน Sheet Pile บ่อดัน 1 — ติดอุปสรรคใต้ดิน)"],
    text: "ปูกระเบื้องทางเท้า 31.36 ตร.ม. STA.3+650 · เทสน้ำ STA.1+150 และ STA.1+850 · รอถอน Sheet Pile บ่อดัน 1 STA.0+350 (ติดอุปสรรคใต้ดิน) · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1m6KL2pD8ArsUduZCbbtsCCasPWeppIjR/view?usp=drivesdk" },

  { date: "24 พ.ย. 2569", month: 11,
    segs: ["STA.3+650 (ปูกระเบื้องทางเท้า 31.32 ตร.ม.)","STA.0+000 (เทสน้ำ)","STA.0+350 (รอถอน Sheet Pile บ่อดัน 1 — ติดอุปสรรคใต้ดิน)","STA.1+850 (ตัดบรรจบ 1 จุด / ติดตั้งหัวดับเพลิง 150 มม. 1 จุด)"],
    text: "ปูกระเบื้องทางเท้า 31.32 ตร.ม. STA.3+650 · เทสน้ำ STA.0+000 · รอถอน Sheet Pile บ่อดัน 1 STA.0+350 (ติดอุปสรรคใต้ดิน) · ตัดบรรจบ 1 จุด และติดตั้งหัวดับเพลิง 150 มม. 1 จุด STA.1+850",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1mGQV5k-0Vif6wvZe4B4BcQwbIPszmmz9/view?usp=drivesdk" },

  { date: "25 พ.ย. 2569", month: 11,
    segs: ["STA.3+650 (ทำคันหิน 12 ม.)","STA.0+000 (เปิดหลุมตัดบรรจบ)","STA.0+350 (รอถอน Sheet Pile บ่อดัน 1 — ติดอุปสรรคใต้ดิน)"],
    text: "ทำคันหิน STA.3+650 ยาว 12 ม. · เปิดหลุมตัดบรรจบ STA.0+000 · รอถอน Sheet Pile บ่อดัน 1 STA.0+350 (ติดอุปสรรคใต้ดิน) · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/19TBrFOkmn7BfCa014MpFGAcjLm8VqxOi/view?usp=drivesdk" },

  { date: "26 พ.ย. 2569", month: 11,
    segs: ["STA.3+650 (ปูกระเบื้องทางเท้า 28.16 ตร.ม.)","STA.0+000 (ตัดบรรจบ 3 จุด)","STA.0+350 (รอถอน Sheet Pile บ่อดัน 1 — ติดอุปสรรคใต้ดิน)","STA.1+040 (รอถอน Sheet Pile บ่อดัน 2 — ติดอุปสรรคใต้ดิน)"],
    text: "ปูกระเบื้องทางเท้า 28.16 ตร.ม. STA.3+650 · ตัดบรรจบ STA.0+000 3 จุด · รอถอน Sheet Pile บ่อดัน 1 (STA.0+350) และบ่อดัน 2 (STA.1+040) ติดอุปสรรคใต้ดิน · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/12j3yy6BlCwrplM5L7d_huevYQ8jyk03k/view?usp=drivesdk" },

  { date: "27 พ.ย. 2569", month: 11,
    segs: ["STA.3+650 (ปูกระเบื้องทางเท้า 28.16 ตร.ม.)","STA.1+040 (รอถอน Sheet Pile บ่อดัน 2 — ติดอุปสรรคใต้ดิน)"],
    text: "ปูกระเบื้องทางเท้า 28.16 ตร.ม. STA.3+650 · รอถอน Sheet Pile บ่อดัน 2 STA.1+040 (ติดอุปสรรคใต้ดิน) · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1x9AzIItj_jYPXKEIlSRr5ON2zDWewer_/view?usp=drivesdk" },

  { date: "28 พ.ย. 2569", month: 11,
    segs: ["STA.3+350 (ปูกระเบื้องทางเท้า 35.20 ตร.ม.)","STA.1+040 (รอถอน Sheet Pile บ่อดัน 2 — ติดอุปสรรคใต้ดิน)","STA.0+800 (วางท่อ PVC Ø300 มม. 26 ม.)","STA.0+826 (วางท่อ ST Ø300 มม. 6 ม.)","STA.1+980 (ทำแท่นรับสามทางและประตูน้ำ)"],
    text: "วางท่อ PVC Ø300 มม. STA.0+800 ยาว 26 ม. (ท่อเต็ม 4 ท่อน × 6 ม. + ท่อตัด 2 ม.; สะสม 895.7 ม.) · วางท่อ ST Ø300 มม. STA.0+826 ยาว 6 ม. (ท่อเต็ม 1 ท่อน; สะสม 257.60 ม.) · ทำแท่นรับสามทางและประตูน้ำ STA.1+980 · ปูกระเบื้องทางเท้า 35.20 ตร.ม. STA.3+350 · รอถอน Sheet Pile บ่อดัน 2 STA.1+040 (ติดอุปสรรคใต้ดิน)",
    meters: 32, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1tFew5za-OprNcZ-Z0eoC0hdAHEazsvv9/view?usp=drivesdk" },

  { date: "29 พ.ย. 2569", month: 11,
    segs: ["STA.3+350 (ปูกระเบื้องทางเท้า 52.80 ตร.ม.)","STA.1+040 (รอถอน Sheet Pile บ่อดัน 2 — ติดอุปสรรคใต้ดิน)","STA.1+010 (วางท่อ PVC Ø300 มม. 35 ม.)","STA.1+045 (วางท่อ ST Ø300 มม. 6 ม.)"],
    text: "วางท่อ PVC Ø300 มม. STA.1+010 ยาว 35 ม. (ท่อเต็ม 5 ท่อน × 6 ม. + ท่อตัด 5 ม.; สะสม 930.7 ม.) · วางท่อ ST Ø300 มม. STA.1+045 ยาว 6 ม. (ท่อเต็ม 1 ท่อน; สะสม 263.60 ม.) · ปูกระเบื้องทางเท้า 52.80 ตร.ม. STA.3+350 · รอถอน Sheet Pile บ่อดัน 2 STA.1+040 (ติดอุปสรรคใต้ดิน)",
    meters: 41, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1fp6bvwu6RQomkK0SXJ5CBPq-8awi4ZGa/view?usp=drivesdk" },

  { date: "30 พ.ย. 2569", month: 11,
    segs: ["STA.3+350 (ปูกระเบื้องทางเท้า 58.56 ตร.ม.)","STA.1+040 (รื้อถอน Sheet Pile บ่อดัน 2 — ติดอุปสรรคใต้ดิน)","STA.0+500 (ทำแท่นรับตุ๊กตา 300 มม. กับทำหัว Support)"],
    text: "ปูกระเบื้องทางเท้า 58.56 ตร.ม. STA.3+350 · รื้อถอน Sheet Pile บ่อดัน 2 STA.1+040 (ติดอุปสรรคใต้ดิน) · ทำแท่นรับตุ๊กตา 300 มม. กับทำหัว Support STA.0+500 · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1W6p4PvN0bnqtZW29OTFUHAehRWBFiLV5/view?usp=drivesdk" },

  { date: "1 ธ.ค. 2569", month: 12,
    segs: ["STA.3+200 (ปูกระเบื้องทางเท้า 53.60 ตร.ม. / เตรียมร่องเทคอนกรีตทางเข้า-ออก)","STA.1+150 (เทสน้ำ)","STA.1+040 (เคลียร์ความเรียบร้อยบ่อดัน 2)"],
    text: "ปูกระเบื้องทางเท้า 53.60 ตร.ม. STA.3+200 · เตรียมร่องเทคอนกรีตทางเข้า-ออก · เทสน้ำ STA.1+150 · เคลียร์ความเรียบร้อยบ่อดัน 2 STA.1+040 · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1dE5Cto9k7LOj3NnDwx34AU-rS4NOxnz9/view?usp=drivesdk" },

  { date: "2 ธ.ค. 2569", month: 12,
    segs: ["STA.3+200 (ปูกระเบื้องทางเท้า 19.20 ตร.ม.)","STA.3+100–3+550 (เทคอนกรีตทางเข้า-ออก 30 ตร.ม. หนา 0.20 ม. 280 ksc)","STA.1+150 (เทสน้ำและแก้ไขจุดรั่ว)","STA.1+040 (นำแผ่น Sheet Pile บ่อดัน 2 ออกจากหน้างาน)"],
    text: "ปูกระเบื้องทางเท้า 19.20 ตร.ม. STA.3+200 · เทคอนกรีตทางเข้า-ออก 30 ตร.ม. หนา 0.20 ม. 280 ksc STA.3+100–3+550 · เทสน้ำและแก้ไขจุดรั่ว STA.1+150 · นำแผ่น Sheet Pile บ่อดัน 2 ออกจากหน้างาน STA.1+040 · ไม่มีงานวางท่อ (แผนวางท่อ ST 6 ม. STA.0+720 ยังไม่ได้ทำ)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1-1gzpWtr0g7YgkLsexu-7iNKQ9bR4a_0/view?usp=drivesdk" },

  { date: "3 ธ.ค. 2569", month: 12,
    segs: ["STA.3+100 (ปูกระเบื้องทางเท้า 45.40 ตร.ม.)","STA.3+100–3+550 (เตรียมร่องเทคอนกรีตทางเข้า-ออก 30 ตร.ม.)","STA.1+720 (วางท่อ ST Ø300 มม. 6 ม.)","STA.1+150 (เทสน้ำและแก้ไขจุดรั่ว)","STA.1+040 (เคลียร์ความเรียบร้อยบ่อดัน 2)"],
    text: "วางท่อ ST Ø300 มม. STA.1+720 ยาว 6 ม. (ท่อเต็ม 1 ท่อน; สะสม 269.60 ม.) · ปูกระเบื้องทางเท้า 45.40 ตร.ม. STA.3+100 · เตรียมร่องเทคอนกรีตทางเข้า-ออก STA.3+100–3+550 · เทสน้ำและแก้ไขจุดรั่ว STA.1+150 · เคลียร์ความเรียบร้อยบ่อดัน 2 STA.1+040",
    meters: 6, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1fHCcR7mGg9iRE22iZfGYOvBIi_awo-nD/view?usp=drivesdk" },

  { date: "4 ธ.ค. 2569", month: 12,
    segs: ["STA.3+100 (ปูกระเบื้องทางเท้า 21.28 ตร.ม.)","STA.3+100–3+550 (เทคอนกรีตทางเข้า-ออก 30 ตร.ม. 280 ksc)","STA.0+660 (วางท่อ ST Ø300 มม. 6 ม.)","STA.1+150 (เทสน้ำและแก้ไขจุดรั่ว)"],
    text: "วางท่อ ST Ø300 มม. STA.0+660 ยาว 6 ม. (ท่อเต็ม 1 ท่อน; สะสม 275.60 ม.) · ปูกระเบื้องทางเท้า 21.28 ตร.ม. STA.3+100 · เทคอนกรีตทางเข้า-ออก 30 ตร.ม. 280 ksc STA.3+100–3+550 · เทสน้ำและแก้ไขจุดรั่ว STA.1+150",
    meters: 6, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1ri0ouXXGudZSwBetwYleT-2jbo89bbyt/view?usp=drivesdk" },

  { date: "7 ธ.ค. 2569", month: 12,
    segs: ["STA.3+100 (ปูกระเบื้องทางเท้า 24 ตร.ม.)","STA.1+850 (เทสน้ำ)"],
    text: "ปูกระเบื้องทางเท้า 24 ตร.ม. STA.3+100 · เทสน้ำ STA.1+850 · ไม่มีงานวางท่อ (ST Ø300 สะสม 281.60 ม. รวมท่อ ST 6 ม. ที่วางระหว่าง 5–6 ธ.ค.)",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1geZquG8JFQVcICztAvdMfh8xCeRcLH3u/view?usp=drivesdk" },

  { date: "8 ธ.ค. 2569", month: 12,
    segs: ["STA.3+100 (ปูกระเบื้องทางเท้า 24 ตร.ม.)","STA.1+750 (เทสน้ำและแก้ไขท่อรั่ว)","STA.1+850 (เทสน้ำ)","STA.0+000 (ตัดบรรจบ 1 จุด)"],
    text: "ปูกระเบื้องทางเท้า 24 ตร.ม. STA.3+100 · เทสน้ำและแก้ไขท่อรั่ว STA.1+750 · เทสน้ำ STA.1+850 · ตัดบรรจบ STA.0+000 1 จุด (ตามแผน: ตัดบรรจบท่อเดิม ศก.150 มม.) · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/124Aamz_CvxQ2KnCjcWzHLBatJ-X72aGS/view?usp=drivesdk" },

  { date: "9 ธ.ค. 2569", month: 12,
    segs: ["STA.3+050 (ปูกระเบื้องทางเท้า 27.52 ตร.ม.)","STA.1+750 (เทสน้ำ)"],
    text: "ปูกระเบื้องทางเท้า 27.52 ตร.ม. STA.3+050 · เทสน้ำ STA.1+750 · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1GbXqADwyed3Ychb99IyTtneNXMLTx4oo/view?usp=drivesdk" },

  { date: "10 ธ.ค. 2569", month: 12,
    segs: ["STA.3+050 (ปูกระเบื้องทางเท้า 24.96 ตร.ม.)","STA.1+750 (เทสน้ำ)"],
    text: "ปูกระเบื้องทางเท้า 24.96 ตร.ม. STA.3+050 · เทสน้ำ STA.1+750 (ต่อเนื่องวันที่ 3 หลังแก้ไขท่อรั่ว) · ไม่มีงานวางท่อ",
    meters: 0, unconfirmed: false, reportUrl: "https://drive.google.com/file/d/1AwLMrOLVpkW1hQVPV84paB7yTuj7fTT7/view?usp=drivesdk" }

];

// PID903_MONTHLY — ผลงาน % รายเดือนเทียบแผน (ที่มา: ไฟล์ "07 รายงานประจำเดือน pid903.xlsx" ชีตเดือนล่าสุด แถว "แผนงาน (%)" / "ผลงาน (%)")
// หน่วยเป็น % ของสัญญา · แผนตามแก้ไขสัญญาครั้งที่ 1 ตั้งต้นจากผลงานสะสม 18.5% ณ ก.ย. 69 (แผน ส.ค.–ก.ย. 69 จึงเท่ากับผลงาน)
// อัปเดตเดือนละครั้งเมื่อได้รายงานประจำเดือน: ต่อท้าย actualMonthly 1 ค่า และแก้ planMonthly ถ้ารายงานปรับแผน
const PID903_MONTHLY = {
  asOf: "พ.ย. 2569",
  report: "รายงานประจำเดือน ครั้งที่ 4 (พ.ย. 2569)",
  months: ["ส.ค. 69","ก.ย. 69","ต.ค. 69","พ.ย. 69","ธ.ค. 69","ม.ค. 70","ก.พ. 70","มี.ค. 70","เม.ย. 70"],
  planMonthly: [10, 8.5, 16, 18, 18, 14, 8, 6.5, 1],
  actualMonthly: [10, 8.5, 16, 19],
  // ปริมาณท่อตามรายงานประจำเดือน (มาจาก payment ครั้งล่าสุด) — ฐานของ % รายชนิดท่อ
  reportQty: { asOf: "พ.ย. 2569", AC_laidM: 1819.05, PVC_laidM: 815, ST_laidM: 281.6 },
  // ปริมาณสะสมตามรายงานประจำวันวันสุดท้ายของเดือนที่รายงานประจำเดือนปิด
  // ผลงานหลังสิ้นเดือนของแต่ละชนิด = max(0, ยอดรายวันล่าสุด − max(ยอดนี้, reportQty)) เพื่อไม่นับซ้ำกับรายงานประจำเดือน
  baseQty: { asOf: "30 พ.ย. 2569", PVC_laidM: 930.7, AC_pileCount: 802, AC_supportCount: 712, AC_laidM: 1673, ST_laidM: 263.6 },
  // งานอื่นที่ไม่ใช่ท่อหลังสิ้นเดือน (จากรายงานประจำวัน) ราคาต่อหน่วยรวม VAT ตามเอกสาร P-1 งวดที่ 4
  // รายการที่ price เป็น null ยังไม่มีราคาในเอกสารเบิกงวดใด จึงยังไม่นับ
  extraAfter: [
    { date: "8 ธ.ค. 2569", item: "ตัดบรรจบท่อเดิม Ø150 มม. STA.0+000 (รายการ 13.2)", qty: 1, unit: "จุด", price: 17200.00 },
    { date: "1–10 ธ.ค. 2569", item: "ปูกระเบื้องทางเท้า", qty: 239.96, unit: "ตร.ม.", price: null },
    { date: "2, 4 ธ.ค. 2569", item: "เทคอนกรีตทางเข้า-ออก หนา 0.20 ม.", qty: 60, unit: "ตร.ม.", price: null }
  ]
};
