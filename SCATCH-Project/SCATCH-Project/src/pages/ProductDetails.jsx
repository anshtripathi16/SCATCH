import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productService } from "../services/productService";
import { useShop } from "../context/ShopContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import {
  Star,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw,
  MapPin,
  Check,
  ArrowLeft
} from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [pincode, setPincode] = useState("");
  const [pincodeMsg, setPincodeMsg] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const item = await productService.getById(id);
        setProduct(item);
        if (item.sizes && item.sizes.length > 0) {
          setSelectedSize(item.sizes[0]);
        }
      } catch (err) {
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  if (loading) return <Loading text="Loading product details..." />;
  if (error || !product) return <ErrorMessage message={error || "Product not found"} />;

  const isSaved = isInWishlist(product.id);
  const images = [product.image, product.hoverImage].filter(Boolean);

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (pincode.trim().length === 6) {
      setPincodeMsg({ success: true, text: "Express Delivery available by Tomorrow! Free Shipping." });
    } else {
      setPincodeMsg({ success: false, text: "Please enter a valid 6-digit Pincode." });
    }
  };

  return (
    <div className="product-details-page">
      <button className="back-nav-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back to Catalog
      </button>

      <div className="details-layout-grid">
        {/* Left Column: Image Showcase */}
        <div className="details-images-col">
          <div className="main-display-box">
            <img src={images[activeImage] || product.image} alt={product.name} />
          </div>
          {images.length > 1 && (
            <div className="thumb-strip">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  className={`thumb-box ${activeImage === idx ? "active" : ""}`}
                  onClick={() => setActiveImage(idx)}
                >
                  <img src={img} alt="thumb" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Info & Actions */}
        <div className="details-info-col">
          <h2 className="detail-brand">{product.brand}</h2>
          <h1 className="detail-name">{product.name}</h1>

          {/* Rating */}
          <div className="rating-pill large margin-v">
            <span>{product.rating}</span>
            <Star size={14} fill="#ff3f6c" color="#ff3f6c" />
            <span className="rating-divider">|</span>
            <span>{product.ratingCount} Verified Ratings</span>
          </div>

          <div className="divider-line" />

          {/* Price Box */}
          <div className="detail-price-box">
            <span className="detail-current-price">₹{product.price}</span>
            {product.originalPrice && (
              <span className="detail-original-price">₹{product.originalPrice}</span>
            )}
            {product.discount && (
              <span className="detail-discount">({product.discount})</span>
            )}
            <p className="tax-note">inclusive of all taxes</p>
          </div>

          {/* Size Selector */}
          <div className="detail-size-section">
            <div className="size-header">
              <span>SELECT SIZE</span>
              <span className="size-guide">SIZE CHART</span>
            </div>
            <div className="size-btns-row">
              {product.sizes &&
                product.sizes.map((sz) => (
                  <button
                    key={sz}
                    className={`size-pick-btn ${selectedSize === sz ? "active" : ""}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="details-cta-row">
            <button
              className="primary-bag-btn"
              onClick={() => addToCart(product, selectedSize)}
            >
              <ShoppingBag size={20} /> ADD TO BAG
            </button>
            <button
              className={`secondary-wishlist-btn ${isSaved ? "active" : ""}`}
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={20} fill={isSaved ? "#ff3f6c" : "none"} />
              {isSaved ? "WISHLISTED" : "WISHLIST"}
            </button>
          </div>

          {/* Pincode Checker */}
          <div className="pincode-card">
            <div className="pincode-title">
              <Truck size={18} />
              <span>DELIVERY OPTIONS</span>
            </div>
            <form onSubmit={handlePincodeCheck} className="pincode-form-row">
              <div className="input-with-icon">
                <MapPin size={16} />
                <input
                  type="text"
                  placeholder="Enter Pincode (e.g. 110001)"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
              </div>
              <button type="submit" className="check-btn">
                Check
              </button>
            </form>
            {pincodeMsg && (
              <p className={`pincode-result ${pincodeMsg.success ? "success" : "error"}`}>
                {pincodeMsg.text}
              </p>
            )}
          </div>

          {/* Guarantees */}
          <div className="trust-features-grid">
            <div className="trust-item">
              <ShieldCheck size={18} color="#ff3f6c" />
              <span>100% Genuine Product</span>
            </div>
            <div className="trust-item">
              <RefreshCw size={18} color="#ff3f6c" />
              <span>14 Days Easy Exchange</span>
            </div>
          </div>

          {/* Details & Specifications */}
          <div className="product-specifications">
            <h3>PRODUCT DETAILS & SPECIFICATIONS</h3>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
