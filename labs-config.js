/*
 * labs-config.js — ไฟล์ตั้งค่ากลาง (Single Source of Truth)
 * ------------------------------------------------------------------
 * โหลดโดยทั้ง index.html และ sim_*.html ทุกไฟล์ (ต้องโหลด "ก่อน" lab-core.js)
 *
 * ระบบปลดล็อกแบบขั้นบันได (Progressive Unlock):
 *   - unlockLevel = ระดับที่เปิดถึง เช่น 3 → เปิดห้องลำดับที่ 1,2,3 ให้อัตโนมัติ
 *   - order       = ลำดับห้องทดลอง (ห้ามสลับ เพราะใช้เทียบกับ unlockLevel)
 *   - labs        = ตั้ง "ล็อกด้วยรหัส" (locked/code) และ "ป้ายราคา" (price) รายห้อง
 *                   สำหรับสร้างรายได้ (ห้องต้องถึงระดับก่อน จึงจะเห็นช่องกรอกรหัส)
 *
 * วิธีทำให้การเปลี่ยนแปลงมีผลกับผู้เข้าชม "ทุกคน" บน GitHub Pages:
 *   1) แก้ค่าด้านล่างโดยตรง (หรือใช้แผงควบคุมผู้ดูแลใน index.html แล้วกด "คัดลอกโค้ด")
 *   2) commit + push ไฟล์นี้ขึ้น GitHub
 *   3) รอ GitHub Pages deploy ใหม่ (ไม่กี่นาที) จะมีผลกับทุกคน
 *
 * หมายเหตุความปลอดภัย: เว็บนี้เป็น Static Site รหัสทั้งหมดดูได้ผ่าน view-source
 * เหมาะกันคนทั่วไป ไม่เหมาะกับระบบชำระเงิน/ความปลอดภัยระดับสูง
 */
window.LAB_CONFIG = {
  version: 3,
  updatedNote: 'ภาค 2/2569 ใช้คู่กับหนังสือชุดที่ 1 (บทที่ 1-3) เปิดห้อง 1-6',

  // ระดับที่ปลดล็อก: 1 = เปิดเฉพาะห้องแรก, 12 = เปิดครบทุกห้อง
  // แผนภาค 2/2569: 8 ม.ค. = 6 (บท 1-3) · 10 ม.ค. = 9 (บท 4-5) · 24 ม.ค. = 11 (บท 10, 7) · 5 ก.พ. = 12 (บท 11)
  unlockLevel: 6,

  // ลำดับห้องทดลอง (ใช้เทียบกับ unlockLevel) — ห้ามสลับลำดับ
  order: [
    'sim_memory_speed.html',      // 1
    'sim_network_map.html',       // 2  (เพิ่ม 1 ส.ค. 69: เครือข่าย LAN/MAN/WAN + Input/Process/Output — บทที่ 1)
    'sim_compile_interpret.html', // 3  (เพิ่ม 1 ส.ค. 69: Compiler vs Interpreter — บทที่ 2)
    'sim_station.html',           // 4  (เพิ่ม 30 ธ.ค. 69: สถานีสูบน้ำ ST-01 กับชนิดข้อมูล — บทที่ 3 หัวข้อ 3.2)
    'sim_ascii.html',             // 5  (เพิ่ม 29 ธ.ค. 69: เครื่องถอดรหัส ASCII — บทที่ 3 หัวข้อ 3.4)
    'sim_overflow.html',          // 6
    'sim_precedence.html',        // 7
    'sim_station2.html',          // 8  (เพิ่ม 30 ธ.ค. 69: สถานีสูบน้ำ ภาค 2 ฝึก if — บทที่ 5 หัวข้อ 5.2)
    'sim_trace.html',             // 9
    'sim_flowchart.html',         // 10 (ปรับ 1 ส.ค. 69: ย้ายมาก่อน array_train เพราะตารางสอนใหม่สอน Flowchart ในวันที่ 3 ช่วงเช้า ก่อนอาร์เรย์ในช่วงบ่ายวันเดียวกัน)
    'sim_array_train.html',       // 11
    'sim_sort.html'               // 12
  ],

  // ล็อกรหัส + ป้ายราคา รายห้อง (ค่าเริ่มต้น: ไม่ล็อก ทุกห้องฟรี)
  labs: {
    'sim_memory_speed.html':      { locked: false, code: '', price: 'ฟรี' },
    'sim_network_map.html':       { locked: false, code: '', price: 'ฟรี' },
    'sim_compile_interpret.html': { locked: false, code: '', price: 'ฟรี' },
    'sim_station.html':           { locked: false, code: '', price: 'ฟรี' },
    'sim_ascii.html':             { locked: false, code: '', price: 'ฟรี' },
    'sim_overflow.html':          { locked: false, code: '', price: 'ฟรี' },
    'sim_precedence.html':        { locked: false, code: '', price: 'ฟรี' },
    'sim_station2.html':          { locked: false, code: '', price: 'ฟรี' },
    'sim_trace.html':             { locked: false, code: '', price: 'ฟรี' },
    'sim_array_train.html':       { locked: false, code: '', price: 'ฟรี' },
    'sim_flowchart.html':         { locked: false, code: '', price: 'ฟรี' },
    'sim_sort.html':              { locked: false, code: '', price: 'ฟรี' }
  }
};
