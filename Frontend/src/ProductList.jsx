import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProductList = ({ productsData }) => {

  const { category } = useParams();

  const navigate = useNavigate();

  // GET PRODUCTS BASED ON CATEGORY
  const products = productsData[category] || [];

  // IF NO PRODUCTS FOUND
  if (products.length === 0) {

    return (
      <div className="container py-5 text-center">

        <h2 className="text-danger">
          No products found for {category}
        </h2>

      </div>
    );
  }

  return (

    <div className="container py-5">

      {/* PAGE TITLE */}
      <h1 className="text-center text-success fw-bold mb-5">

        {category.toUpperCase()} PRODUCTS

      </h1>

      <div className="row g-4">

        {products.map((item) => (

          <div className="col-md-4" key={item.id}>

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
                <h3 className="text-success fw-bold">
                  {item.name}
                </h3>

                {/* PRODUCT PRICE */}
                <h5 className="my-3">
                  ₹{item.price}
                </h5>

                {/* BUY NOW BUTTON */}
                <button
                  className="btn btn-success px-4"
                  onClick={() => {

                    // GET EXISTING CART
                    const existingCart =
                      JSON.parse(
                        localStorage.getItem("cart")
                      ) || [];

                    // ADD PRODUCT TO CART
                    existingCart.push(item);

                    // SAVE UPDATED CART
                    localStorage.setItem(
                      "cart",
                      JSON.stringify(existingCart)
                    );

                    // GO TO CART PAGE
                    navigate("/cart");
                  }}
                >
                  Buy Now
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default ProductList;