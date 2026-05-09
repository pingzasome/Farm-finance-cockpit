# Orchard Finance Backend

RESTful API สำหรับระบบจัดการรายรับรายจ่ายสวนผลไม้ สร้างด้วย Node.js, Express, MongoDB และ Mongoose

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

ค่าเริ่มต้นใน `.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/farm-finance
CLIENT_URL=http://localhost:5173
```

## API

- `GET /api/health`
- `GET|POST /api/gardens`
- `GET|PUT|DELETE /api/gardens/:id`
- `GET|POST /api/seasons`
- `GET|PUT|DELETE /api/seasons/:id`
- `GET|POST /api/incomes`
- `GET|PUT|DELETE /api/incomes/:id`
- `GET|POST /api/expenses`
- `GET|PUT|DELETE /api/expenses/:id`
- `GET /api/analytics/summary`
- `GET /api/analytics/monthly`
- `GET /api/analytics/category-expenses`
- `GET /api/analytics/garden-profit`
- `GET /api/analytics/fertilizer`
- `GET /api/analytics/export?type=incomes|expenses|profit`

## Filters

ทุก list และ analytics endpoint รองรับ query:

`year`, `month`, `gardenId`, `seasonId`, `fruitType`, `category`, `phase`, `startDate`, `endDate`

ตัวอย่าง:

```bash
curl "http://localhost:5000/api/analytics/summary?year=2026&fruitType=ทุเรียน"
curl "http://localhost:5000/api/analytics/export?type=expenses&year=2026" -o expenses.csv
```
