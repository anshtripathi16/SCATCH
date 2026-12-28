import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { productService } from "../../services/productService";
import { useShop } from "../../context/ShopContext";
import { PlusCircle, ArrowLeft } from "lucide-react";
import { BRANDS, CATEGORIES } from "../../data/products";

const AddProduct = () => {
  const navigate = useNavigate();
  const { showToast } = useShop();

  const [formData, setFormData] = useState({
    name: "",
    brand: BRANDS[0],
    category: "men",
    subCategory: "Topwear",
    price: "",
    originalPrice: "",
    discount: "50% OFF",
    image: "",
    hoverImage: "",
    description: "",
    badge: "New Arrival",
    isTrending: true,
    isDealOfDay: false,
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await productService.create(formData);
      showToast(`Product "${formData.name}" added successfully!`, "success");
      navigate("/admin/products");
    } catch (err) {
      showToast("Failed to create product", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-form-page">
      <button className="back-nav-btn" onClick={() => navigate("/admin/products")}>
        <ArrowLeft size={18} /> Back to Products List
      </button>

      <h2>ADD NEW FASHION PRODUCT</h2>

      <form onSubmit={handleSubmit} className="admin-form-card">
        <div className="form-grid-2">
          <div className="form-group">
            <label>Product Title / Name *</label>
            <input
              type="text"
              placeholder="e.g. Men Slim Fit Denim Shirt"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Brand Name *</label>
            <select
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
            >
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Selling Price (₹) *</label>
            <input
              type="number"
              placeholder="899"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Original MRP (₹)</label>
            <input
              type="number"
              placeholder="1999"
              value={formData.originalPrice}
              onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Discount Badge Text</label>
            <input
              type="text"
              placeholder="55% OFF"
              value={formData.discount}
              onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group margin-top">
          <label>Image URL *</label>
          <input
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            required
          />
        </div>

        <div className="form-group margin-top">
          <label>Hover Preview Image URL</label>
          <input
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            value={formData.hoverImage}
            onChange={(e) => setFormData({ ...formData, hoverImage: e.target.value })}
          />
        </div>

        <div className="form-group margin-top">
          <label>Product Description</label>
          <textarea
            rows={4}
            placeholder="Enter fabric, fit, and style details..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="checkboxes-row margin-top">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={formData.isTrending}
              onChange={(e) => setFormData({ ...formData, isTrending: e.target.checked })}
            />
            <span>Show in Trending Picks</span>
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={formData.isDealOfDay}
              onChange={(e) => setFormData({ ...formData, isDealOfDay: e.target.checked })}
            />
            <span>Mark as Deal of the Day</span>
          </label>
        </div>

        <button type="submit" className="submit-admin-btn" disabled={submitting}>
          {submitting ? "ADDING PRODUCT..." : "CREATE PRODUCT"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
