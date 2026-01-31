import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <h3 className="footer-logo">BeKi store</h3>
          <p>
            High quality electronic products with the best prices and services.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>Blog</li>
            <li>Media</li>
            <li>Features</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>Customer Service</h4>
          <ul>
            <li>Contact Us</li>
            <li>Returns</li>
            <li>Order Tracking</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="footer-socials">
            <span>Facebook</span>
            <span>Twitter</span>
            <span>Instagram</span>
            <span>YouTube</span>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2026 Emetix Store. All Rights Reserved.</p>

        <div className="payment-icons">
          <span>VISA</span>
          <span>MasterCard</span>
          <span>PayPal</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
