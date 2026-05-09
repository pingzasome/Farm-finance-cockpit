import mongoose from 'mongoose';

const seasonSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    gardenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Garden', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    status: {
      type: String,
      enum: ['planning', 'growing', 'harvesting', 'sold', 'closed'],
      default: 'planning'
    },
    note: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Season', seasonSchema);
