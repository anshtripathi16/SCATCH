import React, { useState } from "react";
import { useShop } from "../context/ShopContext";
import {
  X,
  Star,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw,
  MapPin,
  Check,
  Share2
} from "lucide-react";

const ProductQuickView = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    showToast,
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState(null);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isSaved = isInWishlist(product.id);
  const images = [product.image, product.hoverImage].filter(Boolean);

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (pincode.trim().length === 6) {
      setPincodeResult({
        success: true,
        message: "Delivery available by Tomorrow | Free Shipping on this order!",
      });
    } else {
      setPincodeResult({
        success: false,
        message: "Please enter a valid 6-digit Pincode.",
      });
    }
  };

  const handleAddBag = () => {
    const size = selectedSize || (product.sizes ? product.sizes[0] : "Free Size");
    addToCart(product, size);
    setQuickViewProduct(null);
  };

  return (
    <div className="modal-overlay" onClick={() => setQuickViewProduct(null)}>
      <div className="quickview-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close-btn"
          onClick={() => setQuickViewProduct(null)}
        >
          <X size={24} />
        </button>

        <div className="quickview-grid">
          {/* Left Gallery */}
          <div className="quickview-gallery">
            <div className="main-image-box">
              <img
                src={images[activeImageIndex] || product.image}
                alt={product.name}
                className="modal-main-img"
              />
            </div>
            {images.length > 1 && (
              <div className="thumbnail-row">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    className={`thumb-btn ${activeImageIndex === idx ? "active" : ""}`}
                    onClick={() => setActiveImageIndex(idx)}
                  >
                    <img src={img} alt="thumb" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Details */}
          <div className="quickview-details">
            <h2 className="modal-brand">{product.brand}</h2>
            <h1 className="modal-title">{product.name}</h1>

            {/* Rating pill */}
            <div className="modal-rating-row">
              <div className="rating-pill large">
                <span>{product.rating}</span>
                <Star size={14} fill="#ff3f6c" color="#ff3f6c" />
                <span className="rating-divider">|</span>
                <span>{product.ratingCount} Ratings</span>
              </div>
              <span className="verified-buyer-tag">Verified Quality</span>
            </div>

            <div className="modal-divider" />

            {/* Price section */}
            <div className="modal-price-box">
              <span className="modal-current-price">₹{product.price}</span>
              {product.originalPrice && (
                <span className="modal-original-price">₹{product.originalPrice}</span>
              )}
              {product.discount && (
                <span className="modal-discount-tag">({product.discount})</span>
              )}
              <p className="tax-inclusive">inclusive of all taxes</p>
            </div>

            {/* Size selector */}
            <div className="size-selector-section">
              <div className="size-header-row">
                <span className="section-label">SELECT SIZE</span>
                <button className="size-chart-link">SIZE CHART</button>
              </div>
              <div className="size-buttons-grid">
                {product.sizes &&
                  product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`size-select-btn ${
                        (selectedSize || product.sizes[0]) === size ? "active" : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="modal-action-row">
              <button className="add-to-bag-primary-btn" onClick={handleAddBag}>
                <ShoppingBag size={20} /> ADD TO BAG
              </button>
              <button
                className={`wishlist-secondary-btn ${isSaved ? "active" : ""}`}
                onClick={() => toggleWishlist(product)}
              >
                <Heart size={20} fill={isSaved ? "#ff3f6c" : "none"} />
                {isSaved ? "WISHLISTED" : "WISHLIST"}
              </button>
            </div>

            {/* Pincode delivery checker */}
            <div className="pincode-box">
              <div className="pincode-header">
                <Truck size={18} />
                <span>DELIVERY OPTIONS</span>
              </div>
              <form onSubmit={handlePincodeCheck} className="pincode-form">
                <div className="pincode-input-wrapper">
                  <MapPin size={16} className="pincode-icon" />
                  <input
                    type="text"
                    placeholder="Enter Pincode (e.g. 110001)"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                  />
                  <button type="submit" className="pincode-check-btn">
                    Check
                  </button>
                </div>
              </form>
              {pincodeResult && (
                <p className={`pincode-msg ${pincodeResult.success ? "success" : "error"}`}>
                  {pincodeResult.message}
                </p>
              )}
            </div>

            {/* Guarantees */}
            <div className="guarantees-grid">
              <div className="guarantee-item">
                <ShieldCheck size={18} color="#ff3f6c" />
                <span>100% Original Products</span>
              </div>
              <div className="guarantee-item">
                <RefreshCw size={18} color="#ff3f6c" />
                <span>14 Days Easy Returns</span>
              </div>
              <div className="guarantee-item">
                <Truck size={18} color="#ff3f6c" />
                <span>Express Delivery</span>
              </div>
            </div>

            {/* Description */}
            <div className="product-description-section">
              <h4 className="desc-title">PRODUCT DETAILS</h4>
              <p className="desc-text">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuickView;
