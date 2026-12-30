import React, { useState, useEffect } from "react";
import { authService } from "../../services/authService";
import Loading from "../../components/Loading";
import { Users, Mail, ShieldCheck, User } from "lucide-react";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const list = await authService.getUsers();
        setUsers(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  if (loading) return <Loading text="Fetching registered user accounts..." />;

  return (
    <div className="admin-users-page">
      <div className="admin-page-header">
        <div>
          <h2>REGISTERED ACCOUNTS ({users.length})</h2>
          <p>User database synced with backend API (/api/users)</p>
        </div>
      </div>

      <div className="admin-table-card">
        <div className="table-scroll-wrap">
        <table className="admin-custom-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Full Name</th>
              <th>Email Address</th>
              <th>Account Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u._id || idx}>
                <td className="font-bold">{u._id || `USR-${idx + 1}`}</td>
                <td>
                  <div className="user-name-cell">
                    <User size={16} />
                    <span>{u.name}</span>
                  </div>
                </td>
                <td>
                  <div className="user-name-cell">
                    <Mail size={16} />
                    <span>{u.email}</span>
                  </div>
                </td>
                <td>
                  <span
                    className={`role-pill ${
                      u.role === "admin" ? "admin" : "customer"
                    }`}
                  >
                    {u.role === "admin" ? "Admin" : "Customer"}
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

export default UsersList;
