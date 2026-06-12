import React from "react";

import {
  useLocation,
  useNavigate
} from "react-router-dom";

import {
  createOrder
} from "./api";

const Checkout = ({ productsData }) => {

  const location = useLocation();

  const navigate = useNavigate();

  // GET PRODUCT
  const product = location.state;

  // SAFETY CHECK
  if (!product) {

    return (

      <div className="container py-5">

        <h2 className="text-danger text-center">
          No product found
        </h2>

      </div>
    );
  }

  // SIMILAR PRODUCTS
  const similarProducts =
    Object.keys(productsData || {})
      .flatMap((key) => productsData[key])
      .filter(
        (item) => item.name !== product.name
      )
      .slice(0, 4);

  // OTHER COLLECTIONS
  const otherCollections =
    Object.keys(productsData || {}).slice(0, 3);

  // CASH ON DELIVERY FUNCTION
  const handlePayment = async () => {

    try {

      // SAVE ORDER
      const orderData = {

        product: product?.name,

        price: product?.price,

        quantity: 1,

        user: "Guest",

        paymentMethod: "Cash on Delivery",
      };

      await createOrder(orderData);

      alert("Order Placed Successfully");

      navigate(`/success/${product.type}`, {
        state: product
      });

    } catch (err) {

      console.log("Order Error:", err);

    }
  };

  return (

    <div className="container py-5">

      {/* TITLE */}
      <h1 className="text-center text-success fw-bold mb-5">
        Checkout
      </h1>

      {/* PRODUCT DETAILS */}
      <div className="card shadow border-0 p-4 mb-5">

        <div className="row align-items-center">

          <div className="col-md-5 text-center">

            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded"
              style={{
                maxHeight: "300px",
                objectFit: "cover"
              }}
            />

          </div>

          <div className="col-md-7">

            <h2 className="text-success fw-bold">
              {product.name}
            </h2>

            <h4 className="my-3">
              ₹{product.price}
            </h4>

            <p>
              Pay through Cash During Delivery
            </p>

            {/* PAYMENT BUTTON */}
            <button
              className="btn btn-success px-4"
              onClick={handlePayment}
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

      {/* SIMILAR PRODUCTS */}
      <div className="mb-5">

        <h2 className="text-success fw-bold mb-4">
          Similar Products
        </h2>

        <div className="row g-4">

          {similarProducts.map((item, index) => (

            <div className="col-md-3" key={index}>

              <div className="card h-100 shadow border-0 text-center p-3">

                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  style={{
                    height: "180px",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body">

                  <h5>{item.name}</h5>

                  <p>₹{item.price}</p>

                  <button
                    className="btn btn-dark"
                    onClick={() =>
                      navigate(
                        `/shop/${item.type || ""}`
                      )
                    }
                  >
                    View Product
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* OTHER COLLECTIONS */}
      <div>

        <h2 className="text-success fw-bold mb-4">
          Explore Collections
        </h2>

        <div className="row g-4">

          {otherCollections.map(
            (collectionKey) => {

              const collectionProduct =
                productsData[collectionKey]?.[0];

              return (

                <div
                  className="col-md-4"
                  key={collectionKey}
                >

                  <div className="card h-100 shadow border-0 text-center p-3">

                    <h4 className="text-capitalize text-success">
                      {collectionKey}
                    </h4>

                    {collectionProduct && (
                      <>

                        <img
                          src={collectionProduct.image}
                          alt={collectionProduct.name}
                          className="card-img-top"
                          style={{
                            height: "200px",
                            objectFit: "cover"
                          }}
                        />

                        <div className="card-body">

                          <h5>
                            {collectionProduct.name}
                          </h5>

                          <p>
                            ₹{collectionProduct.price}
                          </p>

                          <button
                            className="btn btn-dark"
                            onClick={() =>
                              navigate(
                                `/shop/${collectionKey}`
                              )
                            }
                          >
                            View Collection
                          </button>

                        </div>

                      </>
                    )}

                  </div>

                </div>
              );
            }
          )}

        </div>

      </div>

    </div>
  );
};

export default Checkout;