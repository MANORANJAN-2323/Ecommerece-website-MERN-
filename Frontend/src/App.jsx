import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";

import ViewTable from "./ViewTable";
import Createuser from "./Createuser";
import Edituser from "./Edituser";
import "./App.css";

import Home from "./Home";
import Aboutus from "./Aboutus";
import Contact from "./Contact";
import Notification from "./Notification";
import ProductList from "./ProductList";

import Cart from "./Cart";
import Checkout from "./Checkout";
import Success from "./Success";

// ✅ API IMPORTS
import {
  getProducts,
  addProductApi,
  deleteProductApi,
  updateProductApi,
  // getOrders,
  // createOrder,
  // deleteOrder,
  // updateOrder,
} from "./api";

function App() {

  const productsData = {
    fashion: [
      {
        id: 1,
        name: "Shirt",
        price: 500,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScXzXaThQwnHnmLgVmp9xbObcygQpfwxQNTw&s",
      },
    ],

    electronics: [
      {
        id: 2,
        name: "Laptop",
        price: 50000,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV3Dypewej8FDxKVeOBblJ_XrtlZfEODPTDA&s",
      },
    ],

    accessories: [
      {
        id: 3,
        name: "Watch",
        price: 2000,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      },
    ],

    smartwatch: [
      {
        id: 4,
        name: "Smart Watch",
        price: 3000,
        image:
          "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      },
    ],

    shoes: [
      {
        id: 5,
        name: "Running Shoes",
        price: 1500,
        image:
          "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
      },
    ],

    headphones: [
      {
        id: 6,
        name: "Headphones",
        price: 2000,
        image:
          "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",
      },
    ],
  };

  const initialProducts = [
    {
      id: 1,
      productname: "Shirt",
      customername: "John",
      stock: 20,
      price: 500,
    },

    {
      id: 2,
      productname: "Shoes",
      customername: "David",
      stock: 30,
      price: 1200,
    },

    {
      id: 3,
      productname: "Watch",
      customername: "Sam",
      stock: 40,
      price: 2500,
    },
  ];

  const [products, setProducts] = useState(initialProducts);

  // ✅ LOAD PRODUCTS
  useEffect(() => {

    const loadProducts = async () => {

      try {

        const res = await getProducts();

        const formatted = res.map((p) => ({
          ...p,
          id: p._id,
        }));

        setProducts(formatted);

      } catch (err) {

        console.log("Fetch error:", err);

      }
    };

    loadProducts();

  }, []);

  // ✅ ADD PRODUCT
  const addProduct = async (newProduct) => {

    try {

      const res = await addProductApi(newProduct);

      const saved = {
        ...res,
        id: res._id,
      };

      setProducts([...products, saved]);

    } catch (err) {

      console.log(err);

    }
  };

  // ✅ DELETE PRODUCT
  const deleteProduct = async (id) => {

    try {

      await deleteProductApi(id);

      setProducts(products.filter((p) => p.id !== id));

    } catch (err) {

      console.log(err);

    }
  };

  const [editMode, setEditMode] = useState(false);

  const initialEditState = {
    id: null,
    productname: "",
    customername: "",
    stock: "",
    price: "",
  };

  const [currentProduct, setCurrentProduct] =
    useState(initialEditState);

  const editRow = (product) => {

    setEditMode(true);

    setCurrentProduct(product);

  };

  // ✅ UPDATE PRODUCT
  const updateProduct = async (id, updatedProduct) => {

    try {

      const res = await updateProductApi(id, updatedProduct);

      const updated = {
        ...res,
        id: res._id,
      };

      setEditMode(false);

      setProducts(
        products.map((p) =>
          p.id === id ? updated : p
        )
      );

    } catch (err) {

      console.log(err);

    }
  };

  const [showCrud] = useState(false);

  return (

    <Router>

      <div className="container-fluid bg-light min-vh-100">

        <h1 className="text-center py-3 text-success fw-bold">
          🛒 E-COMMERCE WEBSITE
        </h1>

        {/* NAVBAR */}
        <div className="d-flex justify-content-center gap-4 bg-success p-3 rounded shadow">

          <Link
            className="text-white fw-bold text-decoration-none"
            to="/"
          >
            Home
          </Link>

          <Link
            className="text-white fw-bold text-decoration-none"
            to="/aboutus"
          >
            About Us
          </Link>

          <Link
            className="text-white fw-bold text-decoration-none"
            to="/contact"
          >
            Contact
          </Link>

          <Link
            className="text-white fw-bold text-decoration-none"
            to="/notifications"
          >
            Notification
          </Link>

        </div>

        {!showCrud && (
          <div className="text-center my-3">

            <button className="btn btn-success px-4">
              SignIn / SignUp
            </button>

          </div>
        )}

        {/* ROUTES */}
        {!showCrud && (
          <div className="container bg-white p-4 rounded shadow-sm">

            <Routes>

              <Route path="/" element={<Home />} />

              <Route
                path="/aboutus"
                element={<Aboutus />}
              />

              <Route
                path="/contact"
                element={<Contact />}
              />

              <Route
                path="/notifications"
                element={<Notification />}
              />

              {/* ✅ FIXED ROUTE */}
              <Route
                path="/shop/:category"
                element={
                  <ProductList
                    productsData={productsData}
                  />
                }
              />

            


                  <Route
  path="/cart"
  element={<Cart />}
/>

              <Route
                path="/checkout/:type"
                element={<Checkout />}
              />

              <Route
                path="/success/:type"
                element={<Success />}

              />
              

            </Routes>

          </div>
        )}

        {/* FOOTER */}
        {!showCrud && (
          <footer className="bg-success text-white mt-5 p-4 rounded">

            <div className="row text-center">

              <div className="col-md-4">

                <h5>Smart Shop</h5>

                <p>Your trusted online store.</p>

              </div>

              <div className="col-md-4">

                <h5>Quick Links</h5>

                <p>Home</p>
                <p>About</p>
                <p>Contact</p>

              </div>

              <div className="col-md-4">

                <h5>Contact</h5>

                <p>Email: support@shop.com</p>

                <p>Phone: +91 9876543210</p>

              </div>

            </div>

            <div className="text-center mt-3">

              <small>© 2026 Smart Shop</small>

            </div>

          </footer>
        )}

        {/* CRUD */}
        {showCrud && (
          <>

            <div className="container bg-white p-4 mt-4 rounded shadow">

              {editMode ? (
                <Edituser
                  editrow={editRow}
                  setEdit={setEditMode}
                  currentweb={currentProduct}
                  updateweb1={updateProduct}
                />
              ) : (
                <>
                  <h2 className="text-success">
                    Add New Product
                  </h2>

                  <Createuser info2={addProduct} />
                </>
              )}

            </div>

            <h3 className="text-center mt-4 text-success">
              📦 Product Inventory
            </h3>

            <ViewTable
              info1={products}
              info3={deleteProduct}
              editrow={editRow}
            />

            <div className="text-center mt-3">

              <button className="btn btn-success">
                ⬅ Back to Store
              </button>

            </div>

          </>
        )}

      </div>

    </Router>
  );
}

export default App;