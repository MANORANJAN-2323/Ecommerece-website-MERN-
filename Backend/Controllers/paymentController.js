import dotenv from "dotenv";
import Razorpay from "razorpay";
import Payment from "../models/Payment.js";

// LOAD ENV HERE
dotenv.config();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,

  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const createRazorpayOrder =
  async (req, res) => {

    try {

      const {
        product,
        price,
        quantity,
        user,
      } = req.body;

      const options = {
        amount: price * 100,

        currency: "INR",

        receipt: "receipt_order_1",
      };

      const order =
        await razorpay.orders.create(options);

      const payment = new Payment({
        product,
        price,
        quantity,
        user,

        razorpay_order_id: order.id,
      });

      await payment.save();

      res.json(order);

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Order failed",
      });
    }
  };