import mongoose from 'mongoose';

const gardenSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    fruitType: { type: String, required: true, trim: true },
    areaRai: { type: Number, required: true, min: 0 },
    treeCount: { type: Number, required: true, min: 0 },
    location: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }
  },
  { timestamps: true }
);

export default mongoose.model('Garden', gardenSchema);
