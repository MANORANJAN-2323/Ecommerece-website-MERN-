import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {

  const navigate = useNavigate();

  // LOAD CART PRODUCTS
  const [cartItems, setCartItems] = useState(() => {

    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  // REMOVE PRODUCT
  const removeItem = (index) => {

    const updatedCart = [...cartItems];

    updatedCart.splice(index, 1);

    setCartItems(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  // TOTAL PRICE
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (

    <div className="container py-5">

      {/* TITLE */}
      <h1 className="text-center text-success fw-bold mb-5">
        Shopping Cart
      </h1>

      {/* EMPTY CART */}
      {cartItems.length === 0 ? (

        <div className="alert alert-warning text-center">
          Your Cart Is Empty
        </div>

      ) : (

        <>
          <div className="row g-4">

            {cartItems.map((item, index) => (

              <div className="col-md-4" key={index}>

                <div className="card h-100 shadow border-0">

                  {/* PRODUCT IMAGE */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top"
                    style={{
                      height: "250px",
                      objectFit: "cover"
                    }}
                  />

                  <div className="card-body text-center">

                    {/* PRODUCT NAME */}
                    <h4 className="text-success fw-bold">
                      {item.name}
                    </h4>

                    {/* PRODUCT TYPE */}
                    <p className="text-muted">
                      {item.type}
                    </p>

                    {/* PRODUCT PRICE */}
                    <h5 className="mb-3">
                      ₹{item.price}
                    </h5>

                    {/* CHECKOUT BUTTON */}
                    <button
                      className="btn btn-success me-2"
                      onClick={() =>
                        navigate(
                          `/checkout/${item.type}`,
                          {
                            state: item
                          }
                        )
                      }
                    >
                      Proceed To Checkout
                    </button>

                    {/* REMOVE BUTTON */}
                    <button
                      className="btn btn-danger"
                      onClick={() => removeItem(index)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* TOTAL AMOUNT */}
          <div className="bg-success text-white text-center p-4 rounded shadow mt-5">

            <h2>
              Total Amount : ₹{totalPrice}
            </h2>

          </div>

        </>
      )}

    </div>
  );
};

export default Cart;