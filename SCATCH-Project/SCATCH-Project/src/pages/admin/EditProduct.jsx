import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productService } from "../../services/productService";
import { useShop } from "../../context/ShopContext";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import { ArrowLeft, Save } from "lucide-react";
import { BRANDS, CATEGORIES } from "../../data/products";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useShop();

  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const item = await productService.getById(id);
        setFormData(item);
      } catch (err) {
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  if (loading) return <Loading text="Fetching product data..." />;
  if (error || !formData) return <ErrorMessage message={error || "Product not found"} />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await productService.update(id, formData);
      showToast(`Updated product "${formData.name}"!`, "success");
      navigate("/admin/products");
    } catch (err) {
      showToast("Update failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-form-page">
      <button className="back-nav-btn" onClick={() => navigate("/admin/products")}>
        <ArrowLeft size={18} /> Back to Products List
      </button>

      <h2>EDIT PRODUCT #{id}</h2>

      <form onSubmit={handleSubmit} className="admin-form-card">
        <div className="form-grid-2">
          <div className="form-group">
            <label>Product Title / Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Brand Name</label>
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
            <label>Category</label>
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
            <label>Selling Price (₹)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Original MRP (₹)</label>
            <input
              type="number"
              value={formData.originalPrice || ""}
              onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Discount Badge Text</label>
            <input
              type="text"
              value={formData.discount || ""}
              onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group margin-top">
          <label>Image URL</label>
          <input
            type="url"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            required
          />
        </div>

        <div className="form-group margin-top">
          <label>Product Description</label>
          <textarea
            rows={4}
            value={formData.description || ""}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <button type="submit" className="submit-admin-btn" disabled={submitting}>
          {submitting ? "SAVING CHANGES..." : "SAVE CHANGES"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
