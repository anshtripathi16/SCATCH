import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { useAuth } from "../hooks/useAuth";
import { orderService } from "../services/orderService";
import PaymentGatewayModal from "../components/PaymentGatewayModal";
import {
  MapPin,
  CreditCard,
  ShieldCheck,
  ArrowLeft,
  Smartphone,
  Building2,
  Banknote,
  Lock,
} from "lucide-react";

const Checkout = () => {
  const navigate = useNavigate();
  const {
    cart,
    cartOriginalTotal,
    totalMRPDiscount,
    convenienceFee,
    appliedCoupon,
    cartSubtotal,
    finalCartTotal,
    setCart,
    removeCoupon,
    showToast,
  } = useShop();
  const { user } = useAuth();

  const [address, setAddress] = useState({
    fullName: user ? user.name : "",
    mobile: "",
    pincode: "",
    street: "",
    city: "",
    state: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [isGatewayOpen, setIsGatewayOpen] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="empty-cart-page">
        <div className="empty-cart-card">
          <h2>No items in bag to checkout</h2>
          <p>Add your favorite styles to the bag before proceeding to payment.</p>
          <button onClick={() => navigate("/products")} className="empty-shop-btn">
            GO TO CATALOG
          </button>
        </div>
      </div>
    );
  }

  const handleOpenGateway = (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(address.mobile.trim())) {
      showToast("Please enter a valid 10-digit mobile number.", "error");
      return;
    }
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      showToast("Please enter a valid 6-digit pincode.", "error");
      return;
    }
    setIsGatewayOpen(true);
  };

  const handlePaymentSuccess = async ({
    paymentId,
    paymentMethod: paidMethodLabel,
    paymentStatus,
  }) => {
    try {
      const orderPayload = {
        userEmail: user ? user.email : "",
        items: cart,
        totalAmount: finalCartTotal,
        paymentMethod: paidMethodLabel,
        paymentId,
        paymentStatus,
        shippingAddress: `${address.fullName}, ${address.street}, ${address.city}, ${address.state} - ${address.pincode} (Ph: ${address.mobile})`,
      };

      const createdOrder = await orderService.create(orderPayload);
      setIsGatewayOpen(false);
      setCart([]);
      if (appliedCoupon) removeCoupon();
      showToast(`Order #${createdOrder.id} Placed Successfully!`, "success");
      navigate(`/orders/${createdOrder.id}`);
    } catch {
      setIsGatewayOpen(false);
      showToast("Order placement failed. Try again.", "error");
    }
  };

  const couponDiscount = appliedCoupon
    ? appliedCoupon.discount
      ? appliedCoupon.discount
      : Math.min(
          Math.round((cartSubtotal * appliedCoupon.percent) / 100),
          appliedCoupon.maxDiscount || 9999
        )
    : 0;

  return (
    <div className="checkout-page-container">
      <button className="back-nav-btn" onClick={() => navigate("/cart")}>
        <ArrowLeft size={18} /> Back to Bag
      </button>

      <div className="cart-page-header">
        <div>
          <h2>SHIPPING & PAYMENT CHECKOUT</h2>
          <p className="page-subtitle">Enter your delivery details and complete payment securely</p>
        </div>
        <div className="cart-steps-pill">
          <span className="step">1. BAG</span>
          <span className="divider">&gt;</span>
          <span className="step active">2. ADDRESS</span>
          <span className="divider">&gt;</span>
          <span className="step active">3. PAYMENT</span>
        </div>
      </div>

      <div className="checkout-grid-layout">
        {/* Left Column: Form */}
        <form onSubmit={handleOpenGateway} className="checkout-form-col">
          {/* Shipping Address Section */}
          <div className="checkout-card">
            <div className="card-section-title">
              <MapPin size={20} color="#ff3f6c" />
              <h3>1. SHIPPING ADDRESS</h3>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Recipient full name"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Mobile Number *</label>
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={address.mobile}
                  onChange={(e) =>
                    setAddress({ ...address, mobile: e.target.value.replace(/\D/g, "").slice(0, 10) })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="6-digit pincode"
                  value={address.pincode}
                  onChange={(e) =>
                    setAddress({ ...address, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  placeholder="City"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-grid-2 margin-top">
              <div className="form-group">
                <label>State *</label>
                <input
                  type="text"
                  placeholder="State"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Street Address / Flat / Landmark *</label>
                <input
                  type="text"
                  placeholder="House no., street, landmark"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="checkout-card margin-top-card">
            <div className="card-section-title">
              <CreditCard size={20} color="#ff3f6c" />
              <h3>2. CHOOSE PAYMENT METHOD</h3>
            </div>

            <div className="payment-options-list">
              <label className={`payment-radio-card ${paymentMethod === "UPI" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "UPI"}
                  onChange={() => setPaymentMethod("UPI")}
                />
                <Smartphone size={20} className="payment-icon" />
                <div>
                  <strong>UPI Instant (Google Pay, PhonePe, Paytm, QR)</strong>
                  <p>Fast & secure digital payment with zero extra fee</p>
                </div>
              </label>

              <label className={`payment-radio-card ${paymentMethod === "Card" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "Card"}
                  onChange={() => setPaymentMethod("Card")}
                />
                <CreditCard size={20} className="payment-icon" />
                <div>
                  <strong>Credit / Debit Card</strong>
                  <p>Visa, MasterCard & RuPay cards supported</p>
                </div>
              </label>

              <label className={`payment-radio-card ${paymentMethod === "NetBanking" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "NetBanking"}
                  onChange={() => setPaymentMethod("NetBanking")}
                />
                <Building2 size={20} className="payment-icon" />
                <div>
                  <strong>Net Banking</strong>
                  <p>Pay directly from major Indian banks</p>
                </div>
              </label>

              <label className={`payment-radio-card ${paymentMethod === "COD" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                />
                <Banknote size={20} className="payment-icon" />
                <div>
                  <strong>Cash on Delivery (COD)</strong>
                  <p>Pay cash or UPI when your package arrives</p>
                </div>
              </label>
            </div>
          </div>

          <button type="submit" className="confirm-order-btn">
            <Lock size={18} />
            <span>PROCEED TO PAY (₹{finalCartTotal.toLocaleString()})</span>
          </button>
        </form>

        {/* Right Summary */}
        <div className="checkout-summary-col">
          <div className="checkout-card sticky-summary-card">
            <h3>ORDER SUMMARY ({cart.length} Items)</h3>
            <div className="checkout-items-preview">
              {cart.map((item, idx) => (
                <div key={idx} className="preview-item-row">
                  <img src={item.image} alt={item.name} />
                  <div className="preview-text">
                    <p className="preview-brand">{item.brand}</p>
                    <p className="preview-title">{item.name}</p>
                    <p className="preview-sub">
                      Size: {item.selectedSize} | Qty: {item.quantity}
                    </p>
                    <p className="preview-price">₹{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="price-breakdown-rows">
              <div className="price-row-item">
                <span>Total MRP</span>
                <span>₹{cartOriginalTotal.toLocaleString()}</span>
              </div>
              <div className="price-row-item green">
                <span>Discount on MRP</span>
                <span>-₹{totalMRPDiscount.toLocaleString()}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="price-row-item green">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span>-₹{couponDiscount.toLocaleString()}</span>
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

            <div className="summary-total-box">
              <span>Total Payable Amount</span>
              <span className="payable-amount">₹{finalCartTotal.toLocaleString()}</span>
            </div>

            <div className="secure-badge-box">
              <ShieldCheck size={16} />
              <span>Protected by SCATCH Secure Pay</span>
            </div>
          </div>
        </div>
      </div>

      <PaymentGatewayModal
        isOpen={isGatewayOpen}
        amount={finalCartTotal}
        initialMethod={paymentMethod}
        customerName={address.fullName}
        onClose={() => setIsGatewayOpen(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default Checkout;
