import React from "react";

function Aboutus() {
  return (
    <div className="container py-4">

      {/* Heading */}
      <h1 className="text-center text-success fw-bold mb-3">
        About Us
      </h1>

      {/* Intro */}
      <p className="text-center lead mb-4">
        We are your one-stop destination for trendy fashion and quality products
        at affordable prices. Our goal is to make shopping easy, fast, and enjoyable.
      </p>

      {/* Grid Layout */}
      <div className="row g-4">

        {/* Mission */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center">
            <div className="card-body">
              <h5 className="text-success">🎯 Mission</h5>
              <p>Deliver high-quality products with excellent customer experience.</p>
            </div>
          </div>
        </div>

        {/* Vision */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center">
            <div className="card-body">
              <h5 className="text-success">🚀 Vision</h5>
              <p>To become a trusted global ecommerce brand.</p>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center">
            <div className="card-body">
              <h5 className="text-success">📖 Our Story</h5>
              <p>
                Started with a passion for fashion, we aimed to bring stylish
                products to everyone at the best price.
              </p>
            </div>
          </div>
        </div>

        {/* Offer */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center">
            <div className="card-body">
              <h5 className="text-success">🛍️ What We Offer</h5>
              <ul className="list-unstyled">
                <li>Clothing & Accessories</li>
                <li>Affordable Prices</li>
                <li>Fast Delivery</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Why Choose */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center">
            <div className="card-body">
              <h5 className="text-success">⭐ Why Choose Us</h5>
              <ul className="list-unstyled">
                <li>Quality Products</li>
                <li>Secure Payments</li>
                <li>Easy Returns</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center">
            <div className="card-body">
              <h5 className="text-success">📞 Contact</h5>
              <p>Email: support@shop.com</p>
              <p>Phone: +91 9876543210</p>
            </div>
          </div>
        </div>

      </div>

      {/* Trust Section */}
      <div className="text-center bg-success text-white p-4 rounded mt-5 shadow-sm">
        <h4>Trusted by 10,000+ Customers ⭐</h4>
      </div>

      {/* CTA */}
      <div className="text-center mt-4">
        <button className="btn btn-success px-4 py-2">
          Shop Now
        </button>
      </div>

    </div>
  );
}

export default Aboutus;