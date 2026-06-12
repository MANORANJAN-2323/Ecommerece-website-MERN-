import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProductDetails = ({ productsData }) => {
  const { type } = useParams();
  const navigate = useNavigate();

  const product = productsData[type]?.[0];

  // ✅ SAFETY CHECK
  if (!product) {
    return <h2>No product found</h2>;
  }

  // ✅ Similar products from same category/type
  const similarProducts = productsData[type]?.slice(1, 5) || [];

  // ✅ Other collections/products
  const otherCollections = Object.keys(productsData)
    .filter((key) => key !== type)
    .slice(0, 3);

  return (
    <div style={{ padding: "20px" }}>
      {/* PRODUCT DETAILS */}
      <div>
        <h1>{product.name}</h1>

        <img
          src={product.image}
          alt={product.name}
          width="200"
          style={{ borderRadius: "10px" }}
        />

        <p>
          <strong>Price:</strong> ₹{product.price}
        </p>

        <button
          onClick={() =>
            navigate(`/cart/${type}`, {
              state: product
            })
          }
          style={{
            padding: "10px 20px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px"
          }}
        >
          Add to Cart
        </button>
      </div>

      {/* SIMILAR PRODUCTS */}
      <div style={{ marginTop: "50px" }}>
        <h2>Similar Products</h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap"
          }}
        >
          {similarProducts.length > 0 ? (
            similarProducts.map((item, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  borderRadius: "10px",
                  width: "220px",
                  textAlign: "center"
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  width="150"
                  style={{ borderRadius: "10px" }}
                />

                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <button
                  onClick={() =>
                    navigate(`/product/${type}`, {
                      state: item
                    })
                  }
                  style={{
                    padding: "8px 15px",
                    background: "black",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: "5px"
                  }}
                >
                  View Product
                </button>
              </div>
            ))
          ) : (
            <p>No similar products available.</p>
          )}
        </div>
      </div>

      {/* OTHER COLLECTIONS */}
      <div style={{ marginTop: "50px" }}>
        <h2>Explore Other Collections</h2>

        {otherCollections.map((collectionKey) => {
          const collectionProduct = productsData[collectionKey]?.[0];

          return (
            <div
              key={collectionKey}
              style={{
                marginTop: "20px",
                border: "1px solid #ddd",
                padding: "20px",
                borderRadius: "10px"
              }}
            >
              <h3 style={{ textTransform: "capitalize" }}>
                {collectionKey}
              </h3>

              {collectionProduct && (
                <>
                  <img
                    src={collectionProduct.image}
                    alt={collectionProduct.name}
                    width="150"
                    style={{ borderRadius: "10px" }}
                  />

                  <h4>{collectionProduct.name}</h4>

                  <p>₹{collectionProduct.price}</p>

                  <button
                    onClick={() =>
                      navigate(`/product/${collectionKey}`)
                    }
                    style={{
                      padding: "8px 15px",
                      background: "black",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                      borderRadius: "5px"
                    }}
                  >
                    View Collection
                  </button>
                  <button
  className="btn btn-dark"
  onClick={() => navigate("/cart")}
>
  Add To Cart
</button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductDetails;