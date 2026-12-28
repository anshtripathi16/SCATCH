import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  LogOut,
  Sparkles,
  X,
  Menu,
  ChevronDown,
  Percent,
  Flame,
  ShieldCheck
} from "lucide-react";

const Navbar = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    cart,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAuthOpen,
    user,
    logoutUser,
  } = useShop();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = [
    { id: "men", label: "MEN" },
    { id: "women", label: "WOMEN" },
    { id: "kids", label: "KIDS" },
    { id: "footwear", label: "FOOTWEAR" },
    { id: "beauty", label: "BEAUTY" },
    { id: "accessories", label: "ACCESSORIES" },
  ];

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky-header">
      {/* Top Banner Notice */}
      <div className="top-bar">
        <div className="top-bar-content">
          <span className="offer-tag">
            <Flame className="inline-icon" size={14} /> BIG FASHION FESTIVAL IS LIVE!
          </span>
          <span className="top-text">
            Flat ₹500 OFF on First Purchase | Use Code: <strong>SCATCH500</strong>
          </span>
          <span className="top-guarantee hidden-mobile">
            <ShieldCheck size={14} className="inline-icon" /> 100% Original Brands
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar-container">
        <div className="nav-left">
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="brand-logo" onClick={() => setSelectedCategory("all")}>
            <div className="logo-icon-box">
              <Sparkles size={22} color="#ffffff" />
            </div>
            <div className="logo-text">
              SCATCH<span className="logo-accent">STUDIO</span>
              <span className="studio-badge">STUDIO</span>
            </div>
          </Link>

          {/* Category Desktop Menu */}
          <div className="desktop-menu">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`nav-link ${selectedCategory === cat.id ? "active" : ""}`}
                onClick={() => handleCategorySelect(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="nav-center">
          <div className="search-bar-wrapper">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (window.location.pathname !== "/") {
                  navigate("/");
                }
              }}
              className="search-input"
            />
            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Right Action Icons */}
        <div className="nav-right">
          {/* User Profile */}
          <div
            className="profile-dropdown-container"
            onMouseEnter={() => setIsProfileDropdownOpen(true)}
            onMouseLeave={() => setIsProfileDropdownOpen(false)}
          >
            <button
              className="nav-action-btn"
              onClick={() => {
                if (!user) setIsAuthOpen(true);
              }}
            >
              <User size={20} />
              <span className="btn-label">
                {user ? user.name.split(" ")[0] : "Profile"}
              </span>
            </button>

            {/* Hover Menu */}
            {isProfileDropdownOpen && (
              <div className="profile-dropdown-menu">
                {user ? (
                  <>
                    <div className="user-welcome">
                      <p className="user-greeting">Hello, <strong>{user.name}</strong></p>
                      <p className="user-email">{user.email}</p>
                    </div>
                    <div className="dropdown-divider" />
                    <Link to="/about" className="dropdown-item">About Us</Link>
                    <Link to="/contact" className="dropdown-item">Customer Support</Link>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item logout-btn" onClick={logoutUser}>
                      <LogOut size={16} /> Logout
                    </button>
                  </>
                ) : (
                  <div className="user-welcome-auth">
                    <p className="welcome-heading">Welcome to SCATCH</p>
                    <p className="welcome-sub">To access orders and wishlist</p>
                    <button
                      className="login-register-btn"
                      onClick={() => {
                        setIsAuthOpen(true);
                        setIsProfileDropdownOpen(false);
                      }}
                    >
                      LOGIN / SIGNUP
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Wishlist */}
          <button
            className="nav-action-btn"
            onClick={() => setIsWishlistOpen(true)}
            title="Wishlist"
          >
            <div className="icon-with-badge">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="badge-count">{wishlist.length}</span>
              )}
            </div>
            <span className="btn-label">Wishlist</span>
          </button>

          {/* Bag */}
          <button
            className="nav-action-btn bag-btn"
            onClick={() => setIsCartOpen(true)}
            title="Shopping Bag"
          >
            <div className="icon-with-badge">
              <ShoppingBag size={20} />
              {totalCartCount > 0 && (
                <span className="badge-count pink">{totalCartCount}</span>
              )}
            </div>
            <span className="btn-label">Bag</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-content">
            <div className="mobile-menu-header">
              <h3>Categories</h3>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="mobile-categories">
              <button
                className={`mobile-cat-item ${selectedCategory === "all" ? "active" : ""}`}
                onClick={() => handleCategorySelect("all")}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`mobile-cat-item ${selectedCategory === cat.id ? "active" : ""}`}
                  onClick={() => handleCategorySelect(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
              <div className="mobile-divider" />
              <Link to="/about" className="mobile-cat-item" onClick={() => setIsMobileMenuOpen(false)}>
                About Us
              </Link>
              <Link to="/contact" className="mobile-cat-item" onClick={() => setIsMobileMenuOpen(false)}>
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
