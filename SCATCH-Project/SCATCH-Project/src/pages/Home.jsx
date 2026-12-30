import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import CategoryChips from "../components/CategoryChips";
import ProductGrid from "../components/ProductGrid";
import { productService } from "../services/productService";
import { Flame, Sparkles, Tag, ShieldCheck, RefreshCw, Truck } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productService.getAll();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const dealProducts = products.filter((p) => p.isDealOfDay);
  const trendingProducts = products.filter((p) => p.isTrending);

  return (
    <div className="home-page-container">
      {/* Hero Banner Carousel */}
      <HeroBanner />

      {/* Categories chips */}
      <CategoryChips />

      {/* Deal of the Day Flash Banner */}
      {dealProducts.length > 0 && (
        <section className="flash-deals-section">
          <div className="flash-deals-header">
            <div className="flash-title-group">
              <Flame size={24} color="#ff3f6c" className="pulse-icon" />
              <h2>DEAL OF THE DAY</h2>
              <span className="timer-badge">ENDS IN 04h : 12m : 45s</span>
            </div>
            <p className="flash-sub">Unbeatable discount prices on top fashion brands</p>
          </div>
          <ProductGrid products={dealProducts} loading={loading} title="" />
        </section>
      )}

      {/* Trending Collections Grid */}
      <section className="home-grid-wrapper">
        <ProductGrid
          products={trendingProducts.length > 0 ? trendingProducts : products}
          loading={loading}
          title="TRENDING FASHION PICKS"
        />
      </section>

      {/* Promotional Banners Banner Grid */}
      <section className="promo-cards-grid">
        <div className="promo-card gradient-pink">
          <Sparkles size={32} />
          <h3>FLAT ₹500 CASHBACK</h3>
          <p>On orders above ₹1,999 with code SCATCH500</p>
          <button className="promo-btn" onClick={() => navigate("/cart")}>
            CLAIM VOUCHER
          </button>
        </div>

        <div className="promo-card gradient-purple">
          <Tag size={32} />
          <h3>FIRST ORDER SPECIAL</h3>
          <p>Get extra ₹100 Off + Free Delivery on first purchase</p>
          <button className="promo-btn" onClick={() => navigate("/products")}>
            SHOP NOW
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;