import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { orderService } from "../services/orderService";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { Package, Truck, MapPin, CreditCard, ArrowLeft, CheckCircle2 } from "lucide-react";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const found = await orderService.getById(id);
        setOrder(found);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <Loading text="Loading order details..." />;
  if (!order) return <ErrorMessage message="Order not found" />;

  return (
    <div className="order-details-page">
      <button className="back-nav-btn" onClick={() => navigate("/orders")}>
        <ArrowLeft size={18} /> Back to My Orders
      </button>

      <div className="order-details-card">
        <div className="order-title-header">
          <div>
            <h2>ORDER #{order.id}</h2>
            <p className="order-date-text">Placed on {order.date}</p>
          </div>
          <span className="order-status-pill green">
            <CheckCircle2 size={16} /> {order.status}
          </span>
        </div>

        <div className="details-two-col">
          {/* Shipping Address */}
          <div className="info-block">
            <div className="block-title">
              <MapPin size={18} color="#ff3f6c" />
              <h4>Delivery Address</h4>
            </div>
            <p className="block-text">{order.shippingAddress}</p>
          </div>

          {/* Payment Method */}
          <div className="info-block">
            <div className="block-title">
              <CreditCard size={18} color="#ff3f6c" />
              <h4>Payment Mode</h4>
            </div>
            <p className="block-text">{order.paymentMethod || "UPI Payment"}</p>
            {order.paymentId && (
              <p className="block-meta">Txn ID: {order.paymentId}</p>
            )}
            {order.paymentStatus && (
              <span className={`payment-status-chip ${order.paymentStatus === "Paid" ? "paid" : "pending"}`}>
                {order.paymentStatus}
              </span>
            )}
          </div>
        </div>

        {/* Ordered items */}
        <div className="ordered-items-section">
          <h3>Items in this Order ({order.items.length})</h3>
          <div className="ordered-items-list">
            {order.items.map((item, idx) => (
              <div key={idx} className="ordered-item-row">
                <img src={item.image} alt={item.name} />
                <div className="item-text-info">
                  <h4 className="item-brand">{item.brand}</h4>
                  <p className="item-title">{item.name}</p>
                  <p className="item-meta">
                    Size: {item.selectedSize} | Qty: {item.quantity}
                  </p>
                </div>
                <div className="item-price-val">₹{item.price * item.quantity}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="order-total-footer">
          <span>Total Price Paid</span>
          <span className="total-amount-val">₹{order.totalAmount}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
