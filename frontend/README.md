# Orchard Finance Frontend

Vue 3 + Vite dashboard สำหรับจัดการรายรับ รายจ่าย ต้นทุน กำไร และ export ข้อมูลสวนผลไม้

## Setup

```bash
cd frontend
npm install
npm run dev
```

ถ้า backend ไม่ได้รันที่ `http://localhost:5000/api` ให้สร้างไฟล์ `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Pages

- `/dashboard` สรุปภาพรวมและกราฟหลัก
- `/gardens` จัดการสวน
- `/gardens/create` เพิ่มสวน
- `/gardens/:id/edit` แก้ไขสวน
- `/seasons` จัดการรอบการผลิต
- `/incomes` บันทึกรายรับ
- `/expenses` บันทึกรายจ่าย
- `/analytics` วิเคราะห์ต้นทุน กำไร รายเดือน รายปี สวน และปุ๋ย
- `/export` ดาวน์โหลด CSV ตาม filter

## Usage

1. รัน backend และ seed data ก่อน
2. เปิด frontend ที่ `http://localhost:5173`
3. เพิ่มสวนหรือใช้ข้อมูลตัวอย่าง
4. เพิ่มรอบการผลิต
5. บันทึกรายรับและรายจ่าย
6. ดู dashboard, analytics และ export CSV
