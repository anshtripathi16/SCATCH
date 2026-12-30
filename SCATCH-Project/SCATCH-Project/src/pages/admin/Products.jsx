import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { productService } from "../../services/productService";
import { useShop } from "../../context/ShopContext";
import Loading from "../../components/Loading";
import { Boxes, PlusCircle, Search, Edit3, Trash2, Eye } from "lucide-react";

const Products = () => {
  const navigate = useNavigate();
  const { showToast } = useShop();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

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

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      await productService.delete(id);
      showToast(`Deleted "${name}"`, "info");
      loadProducts();
    }
  };

  const filtered = products.filter((p) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  if (loading) return <Loading text="Loading product inventory..." />;

  return (
    <div className="admin-products-page">
      <div className="admin-page-header">
        <div>
          <h2>PRODUCT INVENTORY ({filtered.length})</h2>
          <p>Create, update or remove fashion items from your store</p>
        </div>
        <Link to="/admin/add-product" className="primary-action-btn">
          <PlusCircle size={18} /> Add New Product
        </Link>
      </div>

      {/* Search Input Bar */}
      <div className="admin-search-bar">
        <Search size={18} />
        <input
          type="text"
          placeholder="Filter by title, brand, category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Inventory Table */}
      <div className="admin-table-card">
        <div className="table-scroll-wrap">
        <table className="admin-custom-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Brand & Title</th>
              <th>Category</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>
                  <img src={item.image} alt={item.name} className="table-thumb" />
                </td>
                <td>
                  <strong>{item.brand}</strong>
                  <p className="table-sub-text">{item.name}</p>
                </td>
                <td>
                  <span className="cat-chip">{item.category}</span>
                </td>
                <td className="font-bold">₹{item.price}</td>
                <td>{item.discount || "-"}</td>
                <td>⭐ {item.rating}</td>
                <td>
                  <div className="action-buttons-cell">
                    <button
                      className="table-action-btn edit"
                      onClick={() => navigate(`/admin/edit-product/${item.id}`)}
                      title="Edit Product"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      className="table-action-btn delete"
                      onClick={() => handleDelete(item.id, item.name)}
                      title="Delete Product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};

export default Products;
