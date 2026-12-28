import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { useAuth } from "../hooks/useAuth";
import {
  Home,
  ShoppingBag,
  Heart,
  Package,
  User,
  Phone,
  Info,
  LayoutDashboard,
  Boxes,
  PlusCircle,
  Users,
  LogOut,
  LogIn,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldAlert,
  X
} from "lucide-react";

const Sidebar = ({ mobileOpen = false, onCloseMobile = () => {} }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cart } = useShop();
  const { user, logout, isAdmin } = useAuth();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path) => location.pathname === path;

  const handleNavClick = () => {
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
    {mobileOpen && (
      <div
        className="sidebar-mobile-backdrop"
        onClick={onCloseMobile}
        aria-hidden="true"
      />
    )}
    <aside className={`dashboard-sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      {/* Sidebar Header / Brand */}
      <div className="sidebar-brand-header">
        <Link to="/" className="sidebar-brand-link" onClick={handleNavClick}>
          <div className="brand-icon-box">
            <Sparkles size={22} color="#ffffff" />
          </div>
          {!collapsed && (
            <div className="brand-text-wrapper">
              <span className="brand-title">SCATCH</span>
              <span className="brand-subtitle">FASHION STUDIO</span>
            </div>
          )}
        </Link>
        <button
          className="collapse-toggle-btn desktop-only-btn"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand Dashboard" : "Collapse Dashboard"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
        <button
          type="button"
          className="collapse-toggle-btn mobile-close-drawer-btn"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation Sections */}
      <div className="sidebar-nav-container" onClick={handleNavClick}>
        {/* Section 1: STORE & SHOPPING */}
        <div className="nav-section">
          {!collapsed && <p className="nav-section-title">STORE DASHBOARD</p>}
          <ul className="nav-list">
            <li>
              <Link
                to="/"
                className={`nav-item ${isActive("/") ? "active" : ""}`}
                title="Home"
              >
                <Home size={20} />
                {!collapsed && <span>Home</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className={`nav-item ${isActive("/products") ? "active" : ""}`}
                title="All Products"
              >
                <ShoppingBag size={20} />
                {!collapsed && <span>Products</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className={`nav-item ${isActive("/cart") ? "active" : ""}`}
                title="Cart / Bag"
              >
                <div className="icon-with-badge-sidebar">
                  <ShoppingBag size={20} />
                  {totalCartCount > 0 && (
                    <span className="sidebar-badge">{totalCartCount}</span>
                  )}
                </div>
                {!collapsed && <span>Cart / Bag</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/orders"
                className={`nav-item ${isActive("/orders") ? "active" : ""}`}
                title="My Orders"
              >
                <Package size={20} />
                {!collapsed && <span>My Orders</span>}
              </Link>
            </li>
          </ul>
        </div>

        {/* Section 2: ACCOUNT & SUPPORT */}
        <div className="nav-section">
          {!collapsed && <p className="nav-section-title">ACCOUNT & HELP</p>}
          <ul className="nav-list">
            <li>
              <Link
                to="/profile"
                className={`nav-item ${isActive("/profile") ? "active" : ""}`}
                title="Profile"
              >
                <User size={20} />
                {!collapsed && <span>Profile</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`nav-item ${isActive("/contact") ? "active" : ""}`}
                title="Contact Support"
              >
                <Phone size={20} />
                {!collapsed && <span>Contact Us</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`nav-item ${isActive("/about") ? "active" : ""}`}
                title="About Us"
              >
                <Info size={20} />
                {!collapsed && <span>About Us</span>}
              </Link>
            </li>
          </ul>
        </div>

        {/* Section 3: ADMIN MANAGEMENT (visible only to admin) */}
        {isAdmin && (
        <div className="nav-section admin-section">
          {!collapsed && (
            <p className="nav-section-title admin-title">
              <ShieldAlert size={14} className="inline-icon" /> ADMIN PANEL
            </p>
          )}
          <ul className="nav-list">
            <li>
              <Link
                to="/admin/dashboard"
                className={`nav-item admin-link ${isActive("/admin/dashboard") ? "active" : ""}`}
                title="Admin Dashboard"
              >
                <LayoutDashboard size={20} />
                {!collapsed && <span>Overview</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/admin/products"
                className={`nav-item admin-link ${isActive("/admin/products") ? "active" : ""}`}
                title="Manage Products"
              >
                <Boxes size={20} />
                {!collapsed && <span>Manage Products</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/admin/add-product"
                className={`nav-item admin-link ${isActive("/admin/add-product") ? "active" : ""}`}
                title="Add New Product"
              >
                <PlusCircle size={20} />
                {!collapsed && <span>Add Product</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/admin/orders"
                className={`nav-item admin-link ${isActive("/admin/orders") ? "active" : ""}`}
                title="Manage Orders"
              >
                <Package size={20} />
                {!collapsed && <span>Manage Orders</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/admin/users"
                className={`nav-item admin-link ${isActive("/admin/users") ? "active" : ""}`}
                title="Manage Users"
              >
                <Users size={20} />
                {!collapsed && <span>Registered Users</span>}
              </Link>
            </li>
          </ul>
        </div>
        )}
      </div>

      {/* Sidebar Footer User Info */}
      <div className="sidebar-footer">
        {user ? (
          <div className="user-profile-summary">
            {!collapsed ? (
              <div className="user-info-text">
                <p className="user-name">{user.name}</p>
                <p className="user-email">{user.email}</p>
                <span className="role-tag">{isAdmin ? "Admin" : "Customer"}</span>
              </div>
            ) : null}
            <button
              className="logout-icon-btn"
              onClick={logout}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button
            className="login-sidebar-btn"
            onClick={() => navigate("/login")}
          >
            <LogIn size={18} />
            {!collapsed && <span>Login / Register</span>}
          </button>
        )}
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
