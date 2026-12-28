import React from "react";
import { useShop } from "../context/ShopContext";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Search, Heart, ShoppingBag, User, Sparkles, X, Menu } from "lucide-react";

const TopHeader = ({ onOpenMobileMenu }) => {
  const { searchQuery, setSearchQuery, cart, wishlist } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="top-header-bar">
      {/* Mobile Sidebar Drawer Trigger */}
      <button
        type="button"
        className="mobile-drawer-trigger"
        onClick={onOpenMobileMenu}
        aria-label="Open navigation menu"
      >
        <Menu size={22} />
      </button>

      {/* Search Input */}
      <div className="header-search-container">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Search fashion products, brands, sarees, sneakers..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (window.location.pathname !== "/products" && window.location.pathname !== "/") {
              navigate("/products");
            }
          }}
          className="top-search-input"
        />
        {searchQuery && (
          <button className="clear-search-btn" onClick={() => setSearchQuery("")}>
            <X size={16} />
          </button>
        )}
      </div>

      {/* Offer Banner Text */}
      <div className="header-offer-badge hidden-tablet">
        <Sparkles size={16} color="#ff3f6c" />
        <span>Use Code <strong>SCATCH500</strong> for ₹500 OFF</span>
      </div>

      {/* Right Controls */}
      <div className="header-right-actions">
        {/* Wishlist Button */}
        <button
          className="header-action-btn"
          onClick={() => navigate("/products")}
          title="Wishlist"
        >
          <Heart size={18} color="#ff3f6c" />
          <span className="action-label">Wishlist</span>
          {wishlist.length > 0 && (
            <span className="header-badge">{wishlist.length}</span>
          )}
        </button>

        {/* Bag Button */}
        <button
          className="header-action-btn bag-highlight"
          onClick={() => navigate("/cart")}
          title="Shopping Cart"
        >
          <ShoppingBag size={18} />
          <span className="action-label">Bag</span>
          {totalCartCount > 0 && (
            <span className="header-badge pink">{totalCartCount}</span>
          )}
        </button>

        {/* User Pill */}
        <button
          className="header-user-pill"
          onClick={() => navigate(user ? "/profile" : "/login")}
        >
          <div className="user-avatar">
            {user ? user.name.charAt(0).toUpperCase() : <User size={16} />}
          </div>
          <span className="user-pill-name">
            {user ? user.name.split(" ")[0] : "Login"}
          </span>
        </button>
      </div>
    </header>
  );
};

export default TopHeader;
