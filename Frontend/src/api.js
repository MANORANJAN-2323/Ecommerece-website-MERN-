import axios from "axios";

// ================= AXIOS INSTANCE =================
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ==================================================
// PRODUCTS APIs
// ==================================================

// GET PRODUCTS
export const getProducts = async () => {
  try {
    const response = await API.get("/products");
    return response.data;
  } catch (error) {
    console.error("Get Products Error:", error);
    throw error;
  }
};

// ADD PRODUCT
export const addProductApi = async (data) => {
  try {
    const response = await API.post("/products", data);
    return response.data;
  } catch (error) {
    console.error("Add Product Error:", error);
    throw error;
  }
};

// DELETE PRODUCT
export const deleteProductApi = async (id) => {
  try {
    const response = await API.delete(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete Product Error:", error);
    throw error;
  }
};

// UPDATE PRODUCT
export const updateProductApi = async (id, data) => {
  try {
    const response = await API.put(`/products/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Update Product Error:", error);
    throw error;
  }
};

// ==================================================
// ORDERS APIs
// ==================================================

// GET ORDERS
export const getOrders = async () => {
  try {
    const response = await API.get("/orders");
    return response.data;
  } catch (error) {
    console.error("Get Orders Error:", error);
    throw error;
  }
};

// CREATE ORDER
export const createOrder = async (data) => {
  try {
    const response = await API.post("/orders", data);
    return response.data;
  } catch (error) {
    console.error("Create Order Error:", error);
    throw error;
  }
};

// DELETE ORDER
export const deleteOrder = async (id) => {
  try {
    const response = await API.delete(`/orders/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete Order Error:", error);
    throw error;
  }
};

// UPDATE ORDER
export const updateOrder = async (id, data) => {
  try {
    const response = await API.put(`/orders/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Update Order Error:", error);
    throw error;
  }
};

// ==================================================
// PAYMENT APIs
// ==================================================

// CREATE RAZORPAY ORDER
export const createRazorpayOrder = async (data) => {
  try {
    const response = await API.post(
      "/payment/create-razorpay-order",
      data
    );

    return response.data;
  } catch (error) {
    console.error(
      "Create Razorpay Order Error:",
      error
    );

    throw error;
  }
};

export default API;