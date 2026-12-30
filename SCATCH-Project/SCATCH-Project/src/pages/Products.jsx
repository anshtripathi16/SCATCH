import React, { useState, useEffect } from "react";
import ProductGrid from "../components/ProductGrid";
import { productService } from "../services/productService";
import { useShop } from "../context/ShopContext";
import { SlidersHorizontal, RotateCcw, Search, Sparkles } from "lucide-react";
import { BRANDS, CATEGORIES } from "../data/products";

const Products = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    priceSort,
    setPriceSort,
    priceRange,
    setPriceRange,
  } = useShop();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await productService.getAll();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products logic
  const filtered = products.filter((item) => {
    if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
    if (selectedBrand !== "all" && item.brand !== selectedBrand) return false;
    if (item.price > priceRange) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchBrand = item.brand.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchCat) return false;
    }
    return true;
  }).sort((a, b) => {
    if (priceSort === "low-high") return a.price - b.price;
    if (priceSort === "high-low") return b.price - a.price;
    if (priceSort === "rating") return b.rating - a.rating;
    return 0;
  });

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("all");
    setPriceSort("default");
    setPriceRange(5000);
    setSearchQuery("");
  };

  return (
    <div className="products-page-container">
      {/* Sidebar Filter Panel */}
      <aside className="filters-sidebar">
        <div className="filters-header">
          <div className="filter-title-group">
            <SlidersHorizontal size={20} />
            <h3>FILTERS</h3>
          </div>
          <button className="reset-filter-btn" onClick={resetFilters}>
            <RotateCcw size={14} /> Clear All
          </button>
        </div>

        {/* Category Filter */}
        <div className="filter-group">
          <h4 className="filter-label">CATEGORIES</h4>
          <div className="filter-options-list">
            {CATEGORIES.map((cat) => (
              <label key={cat.id} className="filter-checkbox-label">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === cat.id}
                  onChange={() => setSelectedCategory(cat.id)}
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brand Filter */}
        <div className="filter-group">
          <h4 className="filter-label">BRANDS</h4>
          <div className="filter-options-list scrollable">
            <label className="filter-checkbox-label">
              <input
                type="radio"
                name="brand"
                checked={selectedBrand === "all"}
                onChange={() => setSelectedBrand("all")}
              />
              <span>All Brands</span>
            </label>
            {BRANDS.map((brand) => (
              <label key={brand} className="filter-checkbox-label">
                <input
                  type="radio"
                  name="brand"
                  checked={selectedBrand === brand}
                  onChange={() => setSelectedBrand(brand)}
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Max Price Slider */}
        <div className="filter-group">
          <div className="price-slider-header">
            <h4 className="filter-label">MAX PRICE</h4>
            <span className="price-val">₹{priceRange}</span>
          </div>
          <input
            type="range"
            min="400"
            max="5000"
            step="100"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="price-range-slider"
          />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="products-main-content">
        {/* Top Controls Bar */}
        <div className="catalog-top-bar">
          <div className="search-status">
            <h2>FASHION CATALOG</h2>
            <p>Showing {filtered.length} styles</p>
          </div>

          <div className="sort-dropdown-box">
            <label>Sort By:</label>
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value)}
              className="sort-select"
            >
              <option value="default">Recommended</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <ProductGrid products={filtered} loading={loading} title="" />
      </main>
    </div>
  );
};

export default Products;
