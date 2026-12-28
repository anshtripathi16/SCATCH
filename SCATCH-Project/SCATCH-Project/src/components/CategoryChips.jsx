import React from "react";
import { useShop } from "../context/ShopContext";
import { Sparkles, User, UserCheck, Smile, Footprints, Watch, Shirt } from "lucide-react";

const CategoryChips = () => {
  const { selectedCategory, setSelectedCategory } = useShop();

  const categories = [
    { id: "all", label: "All Items", icon: <Sparkles size={20} />, bg: "#ff3f6c" },
    { id: "men", label: "Men's Fashion", icon: <User size={20} />, bg: "#282c3f" },
    { id: "women", label: "Ethnic & Western", icon: <UserCheck size={20} />, bg: "#8e2de2" },
    { id: "footwear", label: "Shoes & Kicks", icon: <Footprints size={20} />, bg: "#00b0ff" },
    { id: "accessories", label: "Watches & Shades", icon: <Watch size={20} />, bg: "#ff9800" },
    { id: "kids", label: "Kids Collection", icon: <Smile size={20} />, bg: "#4caf50" },
    { id: "beauty", label: "Beauty & Makeup", icon: <Shirt size={20} />, bg: "#e91e63" },
  ];

  return (
    <div className="category-section">
      <div className="section-header">
        <h2 className="section-title">CATEGORIES TO BAG</h2>
        <p className="section-sub">Explore top fashion picks curated for your style</p>
      </div>

      <div className="category-chips-grid">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-chip-card ${selectedCategory === cat.id ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <div className="chip-icon-circle" style={{ backgroundColor: cat.bg }}>
              {cat.icon}
            </div>
            <span className="chip-label">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryChips;
