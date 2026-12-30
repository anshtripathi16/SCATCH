import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { productService } from "../../services/productService";
import { orderService } from "../../services/orderService";
import { authService } from "../../services/authService";
import Loading from "../../components/Loading";
import {
  Boxes,
  Package,
  Users,
  DollarSign,
  PlusCircle,
  TrendingUp,
  ShieldAlert
} from "lucide-react";

const Dashboard = () => {
  const [productsCount, setProductsCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const products = await productService.getAll();
        const orders = await orderService.getAllAdmin();
        const users = await authService.getUsers();

        setProductsCount(products.length);
        setOrdersCount(orders.length);
        setUsersCount(users.length);

        const rev = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
        setTotalRevenue(rev);
        setRecentOrders(orders.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loading text="Loading admin analytics..." />;

  return (
    <div className="admin-dashboard-page">
      <div className="admin-page-header">
        <div>
          <h2>ADMIN METRICS DASHBOARD</h2>
          <p>Real-time analytics and inventory controls</p>
        </div>
        <Link to="/admin/add-product" className="primary-action-btn">
          <PlusCircle size={18} /> Add New Product
        </Link>
      </div>

      {/* Metric Cards Grid */}
      <div className="metrics-cards-grid">
        <div className="metric-card gradient-pink">
          <div className="metric-icon-box">
            <DollarSign size={24} color="#ffffff" />
          </div>
          <div>
            <p className="metric-label">Total Sales Revenue</p>
            <h3 className="metric-value">₹{totalRevenue.toLocaleString()}</h3>
          </div>
        </div>

        <div className="metric-card gradient-purple">
          <div className="metric-icon-box">
            <Package size={24} color="#ffffff" />
          </div>
          <div>
            <p className="metric-label">Total Orders Placed</p>
            <h3 className="metric-value">{ordersCount} Orders</h3>
          </div>
        </div>

        <div className="metric-card gradient-blue">
          <div className="metric-icon-box">
            <Boxes size={24} color="#ffffff" />
          </div>
          <div>
            <p className="metric-label">Total Products</p>
            <h3 className="metric-value">{productsCount} Items</h3>
          </div>
        </div>

        <div className="metric-card gradient-orange">
          <div className="metric-icon-box">
            <Users size={24} color="#ffffff" />
          </div>
          <div>
            <p className="metric-label">Registered Customers</p>
            <h3 className="metric-value">{usersCount} Users</h3>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="admin-table-card margin-top">
        <div className="table-header">
          <h3>RECENT ORDERS</h3>
          <Link to="/admin/orders" className="table-view-all">
            Manage All Orders &gt;
          </Link>
        </div>

        <div className="table-scroll-wrap">
        <table className="admin-custom-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id}>
                <td className="font-bold">{order.id}</td>
                <td>{order.userEmail}</td>
                <td>{order.date}</td>
                <td>₹{order.totalAmount}</td>
                <td>
                  <span className={`status-pill ${order.status === "Delivered" ? "delivered" : "pending"}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
