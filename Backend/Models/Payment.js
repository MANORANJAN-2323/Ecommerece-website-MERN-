import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    product: String,

    price: Number,

    quantity: Number,

    user: String,

    razorpay_order_id: String,

    payment_status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// CREATE MODEL
const Payment = mongoose.model(
  "Payment",
  paymentSchema
);

// EXPORT MODEL
export default Payment;