import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
  {
    gardenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Garden', required: true },
    seasonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Season', required: true },
    date: { type: Date, required: true },
    category: {
      type: String,
      required: true,
      enum: ['ปุ๋ย', 'ยา', 'ค่าแรงงาน', 'ค่าไฟ', 'ค่าน้ำ', 'ค่าขนส่ง', 'ค่าอุปกรณ์', 'ค่าซ่อมบำรุง', 'อื่น ๆ']
    },
    phase: {
      type: String,
      required: true,
      enum: ['ก่อนขาย', 'ระหว่างดูแลสวน', 'ระหว่างเก็บเกี่ยว', 'หลังขายหมด']
    },
    description: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    quantity: { type: Number, min: 0, default: 0 },
    unit: { type: String, trim: true, default: '' },
    fertilizerFormula: { type: String, trim: true, default: '' },
    fertilizerBrand: { type: String, trim: true, default: '' },
    fertilizerBags: { type: Number, min: 0, default: 0 },
    pricePerBag: { type: Number, min: 0, default: 0 },
    vendor: { type: String, trim: true, default: '' },
    note: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

expenseSchema.pre('validate', function validateFertilizer(next) {
  if (this.category === 'ปุ๋ย') {
    if (!this.fertilizerFormula) this.invalidate('fertilizerFormula', 'ต้องระบุสูตรปุ๋ย');
    if (this.fertilizerBags && this.pricePerBag) {
      this.amount = Number(this.fertilizerBags) * Number(this.pricePerBag);
    }
  }
  next();
});

export default mongoose.model('Expense', expenseSchema);
