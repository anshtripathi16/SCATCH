import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, RefreshCw, Truck, Award } from "lucide-react";

const Footer = () => {
  return (
    <footer className="app-footer">
      {/* Guarantees bar */}
      <div className="footer-features-bar">
        <div className="feature-box">
          <ShieldCheck size={28} className="feature-icon" />
          <div>
            <p className="feature-title">100% ORIGINAL</p>
            <p className="feature-sub">guarantee for all products at scatch.com</p>
          </div>
        </div>

        <div className="feature-box">
          <RefreshCw size={28} className="feature-icon" />
          <div>
            <p className="feature-title">Return within 14days</p>
            <p className="feature-sub">of receiving your order</p>
          </div>
        </div>

        <div className="feature-box">
          <Truck size={28} className="feature-icon" />
          <div>
            <p className="feature-title">Get free delivery</p>
            <p className="feature-sub">for every order above ₹999</p>
          </div>
        </div>

        <div className="feature-box">
          <Award size={28} className="feature-icon" />
          <div>
            <p className="feature-title">Best Quality Guarantee</p>
            <p className="feature-sub">Curated top global brands</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="footer-links-grid">
        <div className="footer-col">
          <h4>ONLINE SHOPPING</h4>
          <Link to="/products">Men's Fashion</Link>
          <Link to="/products">Women's Apparel</Link>
          <Link to="/products">Kids Wear</Link>
          <Link to="/products">Footwear & Sneakers</Link>
          <Link to="/products">Accessories & Watches</Link>
          <Link to="/products">Beauty & Care</Link>
        </div>

        <div className="footer-col">
          <h4>CUSTOMER POLICIES</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/about">FAQ & Support</Link>
          <Link to="/about">T&C</Link>
          <Link to="/about">Terms Of Use</Link>
          <Link to="/about">Track Orders</Link>
          <Link to="/about">Shipping & Delivery</Link>
        </div>

        <div className="footer-col">
          <h4>EXPERIENCE SCATCH APP</h4>
          <p className="footer-text-muted">
            Download our app for exclusive fashion deals and early sale access.
          </p>
          <div className="app-buttons-row">
            <button className="store-badge-btn">Google Play</button>
            <button className="store-badge-btn">App Store</button>
          </div>
        </div>

        <div className="footer-col">
          <h4>KEEP IN TOUCH</h4>
          <p className="footer-text-muted">
            Subscribe to get latest updates on fashion drops and sale dates.
          </p>
          <div className="subscribe-box">
            <input type="email" placeholder="Enter your email" className="sub-input" />
            <button className="sub-btn">SUBSCRIBE</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <p>© 2026 SCATCH Studio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
