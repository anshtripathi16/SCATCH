import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS, COUPONS } from "../data/products";

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // Products & Filter state
  const [products] = useState(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [priceSort, setPriceSort] = useState("default"); // 'low-high', 'high-low', 'rating'
  const [priceRange, setPriceRange] = useState(5000);

  // Cart & Wishlist state (persisted in localStorage)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("scatch_cart");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("scatch_wishlist");
      return saved ? JSON.parse(saved) : [1, 2, 5]; // default initial wishlist items
    } catch (e) {
      return [1, 2, 5];
    }
  });

  // Coupon & Checkout
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // User state synced with backend API
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("scatch_user");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Persistence
  useEffect(() => {
    localStorage.setItem("scatch_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("scatch_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("scatch_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("scatch_user");
    }
  }, [user]);

  // Toast Helper
  const showToast = (msg, type = "success") => {
    setToastMessage({ text: msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Wishlist Handlers
  const toggleWishlist = (product) => {
    const isSaved = wishlist.some((id) => id === product.id);
    if (isSaved) {
      setWishlist((prev) => prev.filter((id) => id !== product.id));
      showToast(`Removed "${product.name.substring(0, 20)}..." from Wishlist`, "info");
    } else {
      setWishlist((prev) => [...prev, product.id]);
      showToast(`Added "${product.name.substring(0, 20)}..." to Wishlist!`, "success");
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  // Cart Handlers
  const addToCart = (product, selectedSize = null, selectedColor = null) => {
    const size = selectedSize || (product.sizes ? product.sizes[0] : "Standard");
    const color = selectedColor || (product.colors ? product.colors[0] : "Standard");

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.selectedSize === size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            ...product,
            selectedSize: size,
            selectedColor: color,
            quantity: 1,
          },
        ];
      }
    });

    showToast(`Added "${product.name.substring(0, 18)}..." to Bag!`, "success");
  };

  const removeFromCart = (cartItemIndex) => {
    setCart((prev) => prev.filter((_, idx) => idx !== cartItemIndex));
    showToast("Item removed from Bag", "info");
  };

  const updateQuantity = (cartItemIndex, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[cartItemIndex].quantity + delta;
      if (newQty <= 0) {
        return prev.filter((_, idx) => idx !== cartItemIndex);
      }
      updated[cartItemIndex].quantity = newQty;
      return updated;
    });
  };

  // Price Calculation
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartOriginalTotal = cart.reduce(
    (acc, item) => acc + (item.originalPrice || item.price) * item.quantity,
    0
  );
  const totalMRPDiscount = cartOriginalTotal - cartSubtotal;

  let couponDiscountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discount) {
      couponDiscountAmount = appliedCoupon.discount;
    } else if (appliedCoupon.percent) {
      couponDiscountAmount = Math.min(
        Math.round((cartSubtotal * appliedCoupon.percent) / 100),
        appliedCoupon.maxDiscount || 9999
      );
    }
  }

  const convenienceFee = cartSubtotal > 0 && cartSubtotal < 1000 ? 99 : 0;
  const finalCartTotal = Math.max(0, cartSubtotal - couponDiscountAmount + convenienceFee);

  const applyCoupon = (code) => {
    setCouponError("");
    const found = COUPONS.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!found) {
      setCouponError("Invalid Coupon Code");
      return false;
    }
    if (cartSubtotal < found.minOrder) {
      setCouponError(`Minimum order value ₹${found.minOrder} required for ${found.code}`);
      return false;
    }
    setAppliedCoupon(found);
    showToast(`Coupon ${found.code} applied successfully!`, "success");
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError("");
    showToast("Coupon removed", "info");
  };

  // Filtered Products Logic
  const filteredProducts = products.filter((item) => {
    // Category check
    if (selectedCategory !== "all" && item.category !== selectedCategory) {
      return false;
    }
    // Brand check
    if (selectedBrand !== "all" && item.brand !== selectedBrand) {
      return false;
    }
    // Max price check
    if (item.price > priceRange) {
      return false;
    }
    // Search Query check
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchBrand = item.brand.toLowerCase().includes(q);
      const matchCategory = item.category.toLowerCase().includes(q);
      const matchSub = item.subCategory ? item.subCategory.toLowerCase().includes(q) : false;
      if (!matchName && !matchBrand && !matchCategory && !matchSub) {
        return false;
      }
    }
    return true;
  }).sort((a, b) => {
    if (priceSort === "low-high") return a.price - b.price;
    if (priceSort === "high-low") return b.price - a.price;
    if (priceSort === "rating") return b.rating - a.rating;
    return 0;
  });

  const logoutUser = () => {
    setUser(null);
    showToast("Logged out successfully", "info");
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        filteredProducts,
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

        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartSubtotal,
        cartOriginalTotal,
        totalMRPDiscount,
        convenienceFee,
        finalCartTotal,

        wishlist,
        toggleWishlist,
        isInWishlist,

        appliedCoupon,
        applyCoupon,
        removeCoupon,
        couponError,

        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isAuthOpen,
        setIsAuthOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        quickViewProduct,
        setQuickViewProduct,
        toastMessage,
        showToast,

        user,
        logoutUser,
        setCart
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
