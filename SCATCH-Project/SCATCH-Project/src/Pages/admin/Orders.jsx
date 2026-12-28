import React, { useState, useEffect } from "react";
import { orderService } from "../../services/orderService";
import { useShop } from "../../context/ShopContext";
import Loading from "../../components/Loading";
import { Package, Truck, CheckCircle2, Clock } from "lucide-react";

const Orders = () => {
  const { showToast } = useShop();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const list = await orderService.getAllAdmin();
      setOrders(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    await orderService.updateStatus(orderId, newStatus);
    showToast(`Updated order ${orderId} status to "${newStatus}"`, "success");
    fetchOrders();
  };

  if (loading) return <Loading text="Loading orders database..." />;

  return (
    <div className="admin-orders-page">
      <div className="admin-page-header">
        <div>
          <h2>MANAGE ORDERS ({orders.length})</h2>
          <p>Update order status and view customer shipments</p>
        </div>
      </div>

      <div className="admin-table-card">
        <div className="table-scroll-wrap">
        <table className="admin-custom-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer Email</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total Paid</th>
              <th>Payment Mode</th>
              <th>Status Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="font-bold">{o.id}</td>
                <td>{o.userEmail}</td>
                <td>{o.date}</td>
                <td>{o.items ? o.items.length : 1} Items</td>
                <td className="font-bold">₹{o.totalAmount}</td>
                <td>{o.paymentMethod || "UPI"}</td>
                <td>
                  <select
                    value={o.status || "Placed"}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    className="status-select-dropdown"
                  >
                    <option value="Placed">Placed</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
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

export default Orders;
