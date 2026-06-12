import React from "react";

function Contact() {
  return (
    <div className="container py-4">

      {/* Heading */}
      <h1 className="text-center text-success fw-bold mb-2">
        Contact Us
      </h1>

      <p className="text-center mb-4">
        We'd love to hear from you! Fill out the form below or reach us directly.
      </p>

      <div className="row g-4">

        {/* Contact Form */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h4 className="text-success mb-3">Send Message</h4>

              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Your Message"
                  ></textarea>
                </div>

                <button className="btn btn-success w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h4 className="text-success mb-3">Get in Touch</h4>

              <p><strong>📧 Email:</strong> support@shop.com</p>
              <p><strong>📞 Phone:</strong> +91 9876543210</p>
              <p><strong>📍 Address:</strong> Chennai, India</p>

              <div className="mt-4">
                <p className="fw-bold">Follow Us:</p>
                <div className="d-flex gap-3 fs-4">
                  <span>🌐</span>
                  <span>📘</span>
                  <span>📸</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Contact;