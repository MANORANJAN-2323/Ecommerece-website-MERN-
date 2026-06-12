import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  product: String,
  price: Number,
  quantity: Number,
  user: String,
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);