import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { cartService } from "../services/cartService";
import {
  ShoppingBag,
  Trash2,
  Tag,
  ShieldCheck,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Check
} from "lucide-react";

const Cart = () => {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartOriginalTotal,
    totalMRPDiscount,
    convenienceFee,
    finalCartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    couponError,
  } = useShop();

  const [couponInput, setCouponInput] = useState("");

  const handleApply = (e) => {
    e.preventDefault();
    if (couponInput) {
      applyCoupon(couponInput);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart-page">
        <div className="empty-cart-card">
          <div className="empty-icon-circle">
            <ShoppingBag size={48} color="#ff3f6c" />
          </div>
          <h2>Your Shopping Bag is Empty</h2>
          <p>Explore thousands of trendy apparel & shoes waiting for you!</p>
          <button className="empty-shop-btn" onClick={() => navigate("/products")}>
            START SHOPPING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-container">
      <div className="cart-page-header">
        <h2>SHOPPING BAG ({cart.length} Items)</h2>
        <div className="cart-steps-pill">
          <span className="step active">1. BAG</span>
          <span className="divider">&gt;</span>
          <span className="step">2. ADDRESS</span>
          <span className="divider">&gt;</span>
          <span className="step">3. PAYMENT</span>
        </div>
      </div>

      <div className="cart-grid-layout">
        {/* Left Column: Items List */}
        <div className="cart-items-column">
          {cart.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="cart-item-card">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <div className="item-brand-row">
                  <span className="item-brand">{item.brand}</span>
                  <button
                    className="remove-item-btn"
                    onClick={() => removeFromCart(idx)}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <h4 className="item-name">{item.name}</h4>

                <div className="item-specs-row">
                  <span className="spec-badge">Size: {item.selectedSize}</span>
                  <div className="qty-picker">
                    <button
                      onClick={() => updateQuantity(idx, -1)}
                      className="qty-btn"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="qty-val">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(idx, 1)}
                      className="qty-btn"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <div className="item-price-row">
                  <span className="item-current-price">₹{item.price * item.quantity}</span>
                  {item.originalPrice && (
                    <span className="item-original-price">
                      ₹{item.originalPrice * item.quantity}
                    </span>
                  )}
                  {item.discount && (
                    <span className="item-discount">{item.discount}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Coupon & Price Summary */}
        <div className="cart-summary-column">
          {/* Coupon Box */}
          <div className="coupon-card">
            <div className="coupon-header">
              <Tag size={18} color="#ff3f6c" />
              <span>COUPONS & OFFERS</span>
            </div>

            {appliedCoupon ? (
              <div className="applied-coupon-box">
                <div>
                  <p className="applied-code">
                    <Check size={14} className="inline-icon" /> {appliedCoupon.code}
                  </p>
                  <p className="applied-desc">{appliedCoupon.description}</p>
                </div>
                <button className="remove-coupon-link" onClick={removeCoupon}>
                  REMOVE
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="coupon-form-row">
                <input
                  type="text"
                  placeholder="Enter Coupon (e.g. SCATCH500)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                />
                <button type="submit" className="apply-coupon-btn">
                  APPLY
                </button>
              </form>
            )}

            {couponError && <p className="coupon-err-msg">{couponError}</p>}
          </div>

          {/* Price Breakdown Details */}
          <div className="price-details-card">
            <h3 className="price-title">PRICE DETAILS ({cart.length} Items)</h3>
            <div className="price-breakdown-rows">
              <div className="price-row-item">
                <span>Total MRP</span>
                <span>₹{cartOriginalTotal}</span>
              </div>
              <div className="price-row-item green">
                <span>Discount on MRP</span>
                <span>-₹{totalMRPDiscount}</span>
              </div>
              {appliedCoupon && (
                <div className="price-row-item green">
                  <span>Coupon Discount</span>
                  <span>
                    -₹
                    {appliedCoupon.discount
                      ? appliedCoupon.discount
                      : Math.round((cartSubtotal * appliedCoupon.percent) / 100)}
                  </span>
                </div>
              )}
              <div className="price-row-item">
                <span>Convenience Fee</span>
                <span>
                  {convenienceFee === 0 ? (
                    <span className="free-tag">FREE</span>
                  ) : (
                    `₹${convenienceFee}`
                  )}
                </span>
              </div>
            </div>

            <div className="price-total-divider" />

            <div className="final-total-row">
              <span>Total Amount</span>
              <span className="final-total-val">₹{finalCartTotal}</span>
            </div>

            <button
              className="place-order-primary-btn"
              onClick={() => navigate("/checkout")}
            >
              PLACE ORDER <ArrowRight size={18} />
            </button>

            <div className="secure-badge-box">
              <ShieldCheck size={16} />
              <span>100% Safe & Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
