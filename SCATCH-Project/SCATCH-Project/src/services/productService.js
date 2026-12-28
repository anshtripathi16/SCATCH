import { PRODUCTS } from "../data/products";

// Persistent product store in memory / localStorage for interactive admin CRUD
let storedProducts = (() => {
  try {
    const saved = localStorage.getItem("scatch_products");
    return saved ? JSON.parse(saved) : PRODUCTS;
  } catch (e) {
    return PRODUCTS;
  }
})();

const saveStorage = (items) => {
  storedProducts = items;
  localStorage.setItem("scatch_products", JSON.stringify(items));
};

export const productService = {
  getAll: async () => {
    return storedProducts;
  },

  getById: async (id) => {
    const numId = Number(id);
    const found = storedProducts.find((p) => p.id === numId || p._id === id);
    if (!found) throw new Error("Product not found");
    return found;
  },

  create: async (newProductData) => {
    const newId = Date.now();
    const created = {
      id: newId,
      _id: String(newId),
      rating: 4.5,
      ratingCount: 1,
      image: newProductData.image || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      sizes: ["S", "M", "L", "XL"],
      ...newProductData,
      price: Number(newProductData.price),
      originalPrice: Number(newProductData.originalPrice || newProductData.price * 1.5),
    };

    const updatedList = [created, ...storedProducts];
    saveStorage(updatedList);
    return created;
  },

  update: async (id, updateData) => {
    const numId = Number(id);
    const updatedList = storedProducts.map((item) => {
      if (item.id === numId || item._id === id) {
        return {
          ...item,
          ...updateData,
          price: Number(updateData.price || item.price),
        };
      }
      return item;
    });
    saveStorage(updatedList);
    return updatedList.find((item) => item.id === numId || item._id === id);
  },

  delete: async (id) => {
    const numId = Number(id);
    const updatedList = storedProducts.filter(
      (item) => item.id !== numId && item._id !== id
    );
    saveStorage(updatedList);
    return { success: true };
  },
};
