import mongoose from 'mongoose';

const wholesaleOrderSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    pricePerKg: {
      type: Number,
      required: true,
    },
    weight: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    wholeseller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    transporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null, // to be set later by farmer
    },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    delivery: {
      startCity: String,
      endCity: { type: String, default: 'Dambulla' },
      distance: Number,
      deliveryCost: Number,
      paid: { type: Boolean, default: false },
    },
    useOwnTransport: { type: Boolean, default: false },
    status: { type: String, default: 'pending' },
    statusTimestamps: {
      accepted: Date,
      collected: Date,
      'in transit': Date,
      delivered: Date,
    },
  },

  {
    timestamps: true,
  }
);

export default mongoose.model('WholesaleOrder', wholesaleOrderSchema);
