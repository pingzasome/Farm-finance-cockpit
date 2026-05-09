import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Expense from '../models/Expense.js';
import Garden from '../models/Garden.js';
import Income from '../models/Income.js';
import Season from '../models/Season.js';

dotenv.config();

const run = async () => {
  await connectDB();
  await Promise.all([Garden.deleteMany(), Season.deleteMany(), Income.deleteMany(), Expense.deleteMany()]);

  const [durianGarden, mangosteenGarden] = await Garden.create([
    {
      name: 'สวนทุเรียนคลองใหญ่',
      fruitType: 'ทุเรียน',
      areaRai: 18,
      treeCount: 420,
      location: 'จันทบุรี',
      description: 'สวนทุเรียนหมอนทองและชะนี',
      status: 'active'
    },
    {
      name: 'สวนมังคุดเขาสมิง',
      fruitType: 'มังคุด',
      areaRai: 12,
      treeCount: 360,
      location: 'ตราด',
      description: 'สวนมังคุดอินทรีย์บางส่วน',
      status: 'active'
    }
  ]);

  const [durianSeason, mangosteenSeason] = await Season.create([
    {
      name: 'ฤดูกาล 2568/2569',
      gardenId: durianGarden._id,
      startDate: '2025-11-01',
      endDate: '2026-07-31',
      status: 'harvesting',
      note: 'เริ่มให้น้ำและบำรุงต้นปลายปี'
    },
    {
      name: 'ฤดูกาล 2568',
      gardenId: mangosteenGarden._id,
      startDate: '2026-01-01',
      endDate: '2026-06-30',
      status: 'growing',
      note: 'ติดตามผลผลิตช่วงฝนแรก'
    }
  ]);

  await Income.create([
    {
      gardenId: durianGarden._id,
      seasonId: durianSeason._id,
      date: '2026-04-18',
      fruitType: 'ทุเรียน',
      quantityKg: 3200,
      pricePerKg: 142,
      buyer: 'ล้งผลไม้เมืองจันท์',
      salesChannel: 'ขายส่ง',
      note: 'ล็อตแรก'
    },
    {
      gardenId: mangosteenGarden._id,
      seasonId: mangosteenSeason._id,
      date: '2026-04-25',
      fruitType: 'มังคุด',
      quantityKg: 2100,
      pricePerKg: 48,
      buyer: 'ตลาดกลางผลไม้',
      salesChannel: 'ตลาดกลาง',
      note: 'คัดเกรดรวม'
    }
  ]);

  await Expense.create([
    {
      gardenId: durianGarden._id,
      seasonId: durianSeason._id,
      date: '2026-02-08',
      category: 'ปุ๋ย',
      phase: 'ระหว่างดูแลสวน',
      description: 'ปุ๋ยบำรุงผล',
      amount: 0,
      quantity: 35,
      unit: 'กระสอบ',
      fertilizerFormula: '8-24-24',
      fertilizerBrand: 'ตราใบเขียว',
      fertilizerBags: 35,
      pricePerBag: 890,
      vendor: 'ร้านเกษตรคลองใหญ่'
    },
    {
      gardenId: durianGarden._id,
      seasonId: durianSeason._id,
      date: '2026-03-12',
      category: 'ค่าแรงงาน',
      phase: 'ระหว่างเก็บเกี่ยว',
      description: 'แรงงานตัดทุเรียน',
      amount: 28000,
      quantity: 7,
      unit: 'วัน',
      vendor: 'ทีมช่างตัดในพื้นที่'
    },
    {
      gardenId: mangosteenGarden._id,
      seasonId: mangosteenSeason._id,
      date: '2026-02-20',
      category: 'ปุ๋ย',
      phase: 'ระหว่างดูแลสวน',
      description: 'ปุ๋ยบำรุงต้น',
      amount: 0,
      quantity: 20,
      unit: 'กระสอบ',
      fertilizerFormula: '15-15-15',
      fertilizerBrand: 'ตราดาวทอง',
      fertilizerBags: 20,
      pricePerBag: 760,
      vendor: 'ร้านเกษตรเขาสมิง'
    },
    {
      gardenId: mangosteenGarden._id,
      seasonId: mangosteenSeason._id,
      date: '2026-03-04',
      category: 'ค่าน้ำ',
      phase: 'ระหว่างดูแลสวน',
      description: 'ค่าน้ำและดูแลระบบสปริงเกอร์',
      amount: 6200,
      quantity: 1,
      unit: 'ครั้ง',
      vendor: 'ช่างระบบน้ำ'
    }
  ]);

  console.log('Seed data created successfully');
  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
