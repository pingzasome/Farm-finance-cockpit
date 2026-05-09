# Orchard Finance

เว็บแอปจัดการรายรับรายจ่ายสวนผลไม้แบบ full-stack แบ่งเป็น `backend/` และ `frontend/`

## ภาพรวมระบบ

ระบบรองรับการจัดการสวนผลไม้, รอบการผลิต, รายรับ, รายจ่าย, วิเคราะห์ต้นทุนและกำไร, ดูกราฟ Dashboard และ Export CSV ตาม Filter

## Folder Structure

```text
backend/
  src/config/db.js
  src/controllers/
  src/models/
  src/routes/
  src/middleware/
  src/utils/
  src/seed/seed.js
frontend/
  src/api/
  src/components/layout/
  src/components/common/
  src/components/charts/
  src/components/tables/
  src/views/
  src/router/
  src/stores/
  src/utils/
```

## MongoDB Connection

ติดตั้ง/เปิด MongoDB local แล้วใช้ค่า:

```env
MONGO_URI=mongodb://127.0.0.1:27017/farm-finance
```

## Install & Run Backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

API จะอยู่ที่ `http://localhost:5000/api`

## Install & Run Frontend

```bash
cd frontend
npm install
npm run dev
```

เว็บจะอยู่ที่ `http://localhost:5173`

## Test API

```bash
curl http://localhost:5000/api/health
curl http://localhost:5000/api/gardens
curl "http://localhost:5000/api/analytics/summary?year=2026"
curl "http://localhost:5000/api/analytics/export?type=expenses&year=2026" -o expenses.csv
```

## วิธีใช้งานระบบ

1. Seed ข้อมูลตัวอย่างสวนทุเรียนและสวนมังคุดด้วย `npm run seed`
2. เข้า `/dashboard` เพื่อดูยอดรวมและกราฟ
3. เข้า `/gardens` เพื่อเพิ่มหรือแก้ไขสวน
4. เข้า `/seasons` เพื่อสร้างรอบการผลิต
5. เข้า `/incomes` และ `/expenses` เพื่อบันทึกข้อมูล
6. เข้า `/analytics` เพื่อดูต้นทุนต่อกิโลกรัม กำไรต่อกิโลกรัม หมวดค่าใช้จ่าย และปุ๋ย
7. เข้า `/export` เพื่อดาวน์โหลด CSV ตาม Filter

## คำแนะนำการต่อยอด

- เพิ่ม authentication และ role owner/admin
- เพิ่ม Excel `.xlsx` ด้วยไลบรารี SheetJS
- เพิ่ม pagination และ server-side sorting สำหรับข้อมูลจำนวนมาก
- เพิ่ม unit/integration tests
- เพิ่ม upload ใบเสร็จและเก็บไฟล์บน S3 compatible storage
