import React from "react";

function Notification() {
  return (
    <div className="container py-4">

      {/* Heading */}
      <h1 className="text-center text-success fw-bold mb-2">
        Notifications
      </h1>

      <p className="text-center mb-4">
        Stay updated with latest offers, updates and alerts.
      </p>

      {/* Notification List */}
      <div className="row g-4">

        {/* Sale */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <span className="badge bg-success mb-2">NEW</span>
              <h5 className="card-title">🔥 Big Sale is Live!</h5>
              <p className="card-text">
                Get up to 50% off on all fashion items. Limited time offer!
              </p>
            </div>
          </div>
        </div>

        {/* Order Shipped */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <span className="badge bg-info text-dark mb-2">INFO</span>
              <h5 className="card-title">📦 Order Shipped</h5>
              <p className="card-text">
                Your order has been shipped and will arrive soon.
              </p>
            </div>
          </div>
        </div>

        {/* Low Stock */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <span className="badge bg-warning text-dark mb-2">ALERT</span>
              <h5 className="card-title">⚠️ Low Stock</h5>
              <p className="card-text">
                Hurry! Some products are running out of stock.
              </p>
            </div>
          </div>
        </div>

        {/* Payment Success */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <span className="badge bg-success mb-2">SUCCESS</span>
              <h5 className="card-title">✅ Payment Successful</h5>
              <p className="card-text">
                Your payment has been completed successfully.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Notification;