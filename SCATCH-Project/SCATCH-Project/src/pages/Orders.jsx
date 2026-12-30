import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { orderService } from "../services/orderService";
import { useAuth } from "../hooks/useAuth";
import Loading from "../components/Loading";
import { Package, Truck, Calendar, ChevronRight, CheckCircle2, Clock } from "lucide-react";

const Orders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const list = await orderService.getUserOrders(user ? user.email : "");
        setOrders(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (loading) return <Loading text="Fetching your orders..." />;

  const getStatusBadge = (status) => {
    if (status === "Delivered") {
      return (
        <span className="status-badge green">
          <CheckCircle2 size={14} /> Delivered
        </span>
      );
    }
    return (
      <span className="status-badge orange">
        <Clock size={14} /> {status || "Processing"}
      </span>
    );
  };

  return (
    <div className="orders-page-container">
      <div className="orders-header">
        <h2>MY ORDERS ({orders.length})</h2>
        <p>Track your current orders and view order history</p>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders-box">
          <Package size={48} color="#ff3f6c" />
          <h3>No Orders Placed Yet</h3>
          <p>Explore fashion catalogue and place your first order today!</p>
          <button className="empty-shop-btn" onClick={() => navigate("/products")}>
            START SHOPPING
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-history-card">
              <div className="order-card-header">
                <div>
                  <span className="order-id">{order.id}</span>
                  <span className="order-date">Placed on {order.date}</span>
                </div>
                {getStatusBadge(order.status)}
              </div>

              <div className="order-items-grid">
                {order.items &&
                  order.items.map((item, idx) => (
                    <div key={idx} className="order-item-tile">
                      <img src={item.image} alt={item.name} />
                      <div className="item-details-mini">
                        <p className="item-name">{item.name}</p>
                        <p className="item-meta">
                          Brand: {item.brand} | Size: {item.selectedSize} | Qty: {item.quantity}
                        </p>
                        <p className="item-price">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
              </div>

              <div className="order-card-footer">
                <div className="delivery-info">
                  <Truck size={16} />
                  <span>
                    {order.status === "Delivered"
                      ? "Package delivered successfully"
                      : `Expected delivery by ${order.estimatedDelivery}`}
                  </span>
                </div>
                <Link to={`/orders/${order.id}`} className="view-details-btn">
                  View Details <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
