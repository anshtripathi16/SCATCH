import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { Heart, Star, ShoppingBag, Check, Flame } from "lucide-react";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist, addToCart } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes ? product.sizes[0] : "Free Size"
  );
  const [added, setAdded] = useState(false);

  const isSaved = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Image container */}
      <div className="product-image-container">
        <img
          src={isHovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && <span className="product-badge-pill">{product.badge}</span>}

        {/* Wishlist Button */}
        <button
          className={`wishlist-heart-btn ${isSaved ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          title={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
        >
          <Heart size={18} fill={isSaved ? "#ff3f6c" : "none"} color={isSaved ? "#ff3f6c" : "#535766"} />
        </button>

        {/* Rating pill */}
        <div className="rating-pill">
          <span className="rating-score">{product.rating}</span>
          <Star size={12} fill="#ff3f6c" color="#ff3f6c" />
          <span className="rating-divider">|</span>
          <span className="rating-count">{product.ratingCount}</span>
        </div>

        {/* Hover Size Selector & Quick Add */}
        {isHovered && (
          <div className="hover-size-overlay">
            <p className="size-overlay-title">Select Size:</p>
            <div className="size-chips-row">
              {product.sizes &&
                product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`size-chip ${selectedSize === s ? "selected" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSize(s);
                    }}
                  >
                    {s}
                  </button>
                ))}
            </div>

            <button
              className={`hover-add-bag-btn ${added ? "added" : ""}`}
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check size={16} /> ADDED TO BAG
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> ADD TO BAG
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Product Text info */}
      <div className="product-info-box">
        <h3 className="brand-name">{product.brand}</h3>
        <p className="product-title">{product.name}</p>

        <div className="price-row">
          <span className="current-price">₹{product.price}</span>
          {product.originalPrice && (
            <span className="original-price">₹{product.originalPrice}</span>
          )}
          {product.discount && (
            <span className="discount-percent">({product.discount})</span>
          )}
        </div>

        {product.isDealOfDay && (
          <div className="deal-tag">
            <Flame size={12} /> DEAL OF THE DAY
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
