import mongoose from 'mongoose';

const AdminConfigSchema = new mongoose.Schema({
  categoryPrices: [
    {
      category: { type: String, required: true, unique: true },
      minPricePerKg: { type: Number, required: true },
    },
  ],
  deliveryRatePerKm: {
    type: Number,
    default: 0,
  },
});

export default mongoose.model('AdminConfig', AdminConfigSchema);
