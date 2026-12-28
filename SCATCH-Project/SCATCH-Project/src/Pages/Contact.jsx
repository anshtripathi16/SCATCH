import React, { useState } from "react";
import { useShop } from "../context/ShopContext";
import { Phone, Mail, MapPin, Send, HelpCircle } from "lucide-react";

const Contact = () => {
  const { showToast } = useShop();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Message sent to customer support!", "success");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page-container">
      <h2>CUSTOMER SUPPORT & CONTACT</h2>
      <p className="contact-sub">Have a question about your order, delivery or return? We're here to help!</p>

      <div className="contact-grid-layout">
        {/* Contact info cards */}
        <div className="contact-info-column">
          <div className="contact-card">
            <Phone size={24} color="#ff3f6c" />
            <div>
              <h4>24x7 Customer Helpline</h4>
              <p>+91 1800-123-4567 (Toll-Free)</p>
            </div>
          </div>

          <div className="contact-card">
            <Mail size={24} color="#ff3f6c" />
            <div>
              <h4>Email Support</h4>
              <p>support@scatch.com</p>
            </div>
          </div>

          <div className="contact-card">
            <MapPin size={24} color="#ff3f6c" />
            <div>
              <h4>Headquarters</h4>
              <p>SCATCH Fashion Park, Sector 44, New Delhi - 110016</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="contact-form-card">
          <h3>SEND US A MESSAGE</h3>

          <div className="form-group margin-top">
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group margin-top">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group margin-top">
            <label>How can we help you?</label>
            <textarea
              rows={5}
              placeholder="Describe your query or order ID..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="submit-contact-btn">
            <Send size={18} /> SEND MESSAGE
          </button>

          {submitted && (
            <p className="contact-success-msg">
              Thank you! Our support team will get back to you within 2 hours.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;