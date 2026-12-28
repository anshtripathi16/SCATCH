import React from "react";
import ProductCard from "./ProductCard";
import Loading from "./Loading";
import { Sparkles, SlidersHorizontal } from "lucide-react";

const ProductGrid = ({ products, loading, title = "TRENDING STYLES" }) => {
  if (loading) return <Loading text="Fetching latest fashion trends..." />;

  return (
    <div className="product-grid-section">
      <div className="grid-header-bar">
        <div>
          <h2 className="grid-title">{title}</h2>
          <p className="grid-subtitle">
            Showing {products.length} products curated for you
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="empty-grid-box">
          <Sparkles size={48} color="#ff3f6c" />
          <h3>No products match your criteria</h3>
          <p>Try clearing your search query or selecting a different category.</p>
        </div>
      ) : (
        <div className="products-responsive-grid">
          {products.map((product) => (
            <ProductCard key={product.id || product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
