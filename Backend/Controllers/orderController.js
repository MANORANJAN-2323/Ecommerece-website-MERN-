import Order from "../Models/Order.js";

// ================= CREATE ORDER =================
export const createOrder = async (req, res) => {
  try {
    const newOrder = new Order(req.body);

    const savedOrder = await newOrder.save();

    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// ================= GET ALL ORDERS =================
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};