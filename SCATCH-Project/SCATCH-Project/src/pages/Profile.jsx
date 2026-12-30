import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useShop } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import { User, Mail, ShieldCheck, MapPin, Package, Heart, LogOut, Edit3 } from "lucide-react";

const Profile = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cart, wishlist } = useShop();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user ? user.name : "");

  if (!user) {
    return (
      <div className="empty-cart-page">
        <h2>Please login to view your profile</h2>
        <button className="empty-shop-btn" onClick={() => navigate("/login")}>
          GO TO LOGIN
        </button>
      </div>
    );
  }

  return (
    <div className="profile-page-container">
      <h2>MY ACCOUNT PROFILE</h2>

      <div className="profile-grid-layout">
        {/* Profile Details Card */}
        <div className="profile-card">
          <div className="profile-header-banner">
            <div className="avatar-circle">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="profile-name">{user.name}</h3>
              <p className="profile-email">{user.email}</p>
              <span className="profile-role-badge">
                {isAdmin ? "Admin Account" : "Registered Customer"}
              </span>
            </div>
          </div>

          <div className="profile-details-list">
            <div className="profile-field">
              <User size={18} className="field-icon" />
              <div>
                <label>Full Name</label>
                <p>{user.name}</p>
              </div>
            </div>

            <div className="profile-field">
              <Mail size={18} className="field-icon" />
              <div>
                <label>Email Address</label>
                <p>{user.email}</p>
              </div>
            </div>

            <div className="profile-field">
              <ShieldCheck size={18} className="field-icon" />
              <div>
                <label>Account Status</label>
                <p>100% Verified Member</p>
              </div>
            </div>
          </div>

          <button className="profile-logout-btn" onClick={logout}>
            <LogOut size={18} /> Logout Account
          </button>
        </div>

        {/* Quick Stats & Navigation */}
        <div className="profile-quick-nav">
          <div className="stat-card" onClick={() => navigate("/orders")}>
            <Package size={28} color="#ff3f6c" />
            <div>
              <h4>My Orders</h4>
              <p>View past order history & track packages</p>
            </div>
          </div>

          <div className="stat-card" onClick={() => navigate("/products")}>
            <Heart size={28} color="#ff3f6c" />
            <div>
              <h4>Wishlist</h4>
              <p>{wishlist.length} saved items waiting for you</p>
            </div>
          </div>

          {isAdmin && (
            <div className="stat-card admin-highlight" onClick={() => navigate("/admin/dashboard")}>
              <ShieldCheck size={28} color="#8e2de2" />
              <div>
                <h4>Admin Dashboard</h4>
                <p>Manage products, categories, orders & users</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
