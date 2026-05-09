import mongoose from 'mongoose';

const incomeSchema = new mongoose.Schema(
  {
    gardenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Garden', required: true },
    seasonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Season', required: true },
    date: { type: Date, required: true },
    fruitType: { type: String, required: true, trim: true },
    quantityKg: { type: Number, required: true, min: 0 },
    pricePerKg: { type: Number, required: true, min: 0 },
    totalAmount: { type: Number, min: 0 },
    buyer: { type: String, trim: true, default: '' },
    salesChannel: { type: String, trim: true, default: '' },
    note: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

incomeSchema.pre('validate', function calculateTotal(next) {
  this.totalAmount = Number(this.quantityKg || 0) * Number(this.pricePerKg || 0);
  next();
});

export default mongoose.model('Income', incomeSchema);
