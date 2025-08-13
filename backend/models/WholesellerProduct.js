import mongoose from 'mongoose';

const wholesellerProductSchema = new mongoose.Schema(
  {
    ProductName: {
      type: String,
      required: true,
    },
    category: { type: String, required: true },
    price: {
      type: Number,
      required: false,
      min: 0,
    },
    quantityKg: { type: Number, required: true }, // purchased quantity in kg
    fromCity: { type: String, required: false }, // from wholesaleOrder.delivery.startCity
    description: { type: String },
    status: {
      type: String,
      enum: ['pending', 'available', 'sold'],
      default: 'pending',
    },
    wholeseller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    wholesaleOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'WholesaleOrder',
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('WholesellerProduct', wholesellerProductSchema);
