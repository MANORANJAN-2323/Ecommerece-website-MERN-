import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {

  const navigate = useNavigate();

  // SEARCH STATE
  const [search, setSearch] = useState("");

  // PRODUCT LIST
  const products = [
    "fashion",
    "electronics",
    "accessories",
    "smartwatch",
    "shoes",
    "headphones",
    "sneakers",
    "watch",
    "mobile"
  ];

  // BUY NOW FUNCTION
      const handleBuyNow = (productType) => {
  navigate(`/shop/${productType}`);
};
  // ADD TO CART FUNCTION
  const addToCart = (product) => {

    // GET EXISTING CART
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    // ADD NEW PRODUCT
    existingCart.push(product);

    // SAVE UPDATED CART
    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    // NAVIGATE TO CART PAGE
    navigate("/cart")
  };

  // SEARCH FUNCTION
  const handleSearch = () => {

    const foundProduct = products.find(
      (item) =>
        item.toLowerCase() === search.toLowerCase()
    );

    if (foundProduct) {
      navigate(`/product/${foundProduct}`);
    } else {
      alert("Product not found");
    }
  };

  return (
    <div className="container py-4">

      {/* SEARCH BAR */}
      <div className="row mb-4">
        <div className="col-md-8 mx-auto">

          <div className="input-group shadow-sm">

            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="btn btn-success"
              onClick={handleSearch}
            >
              Search
            </button>

            {/* CART BUTTON */}
            <button
              className="btn btn-dark"
              onClick={() => navigate("/cart")}
            >
              Cart
            </button>

          </div>

        </div>
      </div>

      {/* HERO */}
      <section className="text-center bg-success text-white p-5 rounded shadow-sm mb-4">
        <h1 className="fw-bold">
          Welcome to Smart Shop
        </h1>

        <p className="lead">
          Shop Smart | Discover Trends | Best Deals Everyday
        </p>
      </section>

      {/* ABOUT */}
      <section className="text-center bg-light p-4 rounded shadow-sm mb-4">

        <h2 className="text-success fw-bold">
          Your One-Stop Online Store
        </h2>

        <p>
          Explore a wide range of products from fashion to electronics.
          Enjoy seamless shopping with secure payments and fast delivery.
        </p>

      </section>

      {/* PRODUCTS */}
      <div className="row g-4">

        {/* Fashion */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScXzXaThQwnHnmLgVmp9xbObcygQpfwxQNTw&s"
              className="card-img-top"
              alt="fashion"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Fashion
              </h5>

              <p className="card-text">
                Trendy and stylish collections for all seasons.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("fashion")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "fashion",
                      name: "Fashion",
                      image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScXzXaThQwnHnmLgVmp9xbObcygQpfwxQNTw&s",
                      price: 999,
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Electronics */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV3Dypewej8FDxKVeOBblJ_XrtlZfEODPTDA&s"
              className="card-img-top"
              alt="electronics"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Electronics
              </h5>

              <p className="card-text">
                Latest gadgets and smart devices at best prices.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("electronics")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "electronics",
                      name: "Electronics",
                      image:
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV3Dypewej8FDxKVeOBblJ_XrtlZfEODPTDA&s",
                      price: 1999
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Accessories */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
              className="card-img-top"
              alt="accessories"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Accessories
              </h5>

              <p className="card-text">
                Upgrade your lifestyle with premium accessories.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("accessories")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "accessories",
                      name: "Accessories",
                      image:
                        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
                      price: 1499
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Smart Watch */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
              className="card-img-top"
              alt="smartwatch"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Smart Watch
              </h5>

              <p className="card-text">
                Stay connected with style and performance.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("smartwatch")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "smartwatch",
                      name: "Smart Watch",
                      image:
                        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
                      price: 2999
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Running Shoes */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
              className="card-img-top"
              alt="shoes"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Running Shoes
              </h5>

              <p className="card-text">
                Comfort and durability for everyday fitness.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("shoes")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "shoes",
                      name: "Running Shoes",
                      image:
                        "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
                      price: 2499
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Headphones */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796"
              className="card-img-top"
              alt="headphones"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Headphones
              </h5>

              <p className="card-text">
                Experience immersive sound quality.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("headphones")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "headphones",
                      name: "Headphones",
                      image:
                        "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",
                      price: 1799
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Sneakers */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              className="card-img-top"
              alt="sneakers"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Sneakers
              </h5>

              <p className="card-text">
                Stylish sneakers designed for comfort and fashion.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("sneakers")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "sneakers",
                      name: "Sneakers",
                      image:
                        "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
                      price: 2299
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Luxury Watch */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              className="card-img-top"
              alt="watch"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Luxury Watch
              </h5>

              <p className="card-text">
                Elegant watches with premium quality finish.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("watch")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "watch",
                      name: "Luxury Watch",
                      image:
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
                      price: 4999
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* Smart Phone */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">

            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
              className="card-img-top"
              alt="mobile"
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="card-title text-success">
                Smart Phone
              </h5>

              <p className="card-text">
                Latest smartphones with powerful performance.
              </p>

              <div className="d-flex justify-content-center gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => handleBuyNow("mobile")}
                >
                  Buy Now
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    addToCart({
                      type: "mobile",
                      name: "Smart Phone",
                      image:
                        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
                      price: 15999
                    })
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Home;