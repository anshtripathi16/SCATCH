const MOCK_ORDERS = [
  {
    id: "ORD-98421",
    date: "2026-09-28",
    items: [
      {
        id: 1,
        name: "Men Pure Cotton Oversized Casual Shirt",
        brand: "Roadster",
        price: 899,
        quantity: 1,
        selectedSize: "L",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: 5,
        name: "Unisex Lightweight Running Sneakers",
        brand: "Puma",
        price: 2499,
        quantity: 1,
        selectedSize: "9",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      }
    ],
    totalAmount: 3398,
    paymentMethod: "UPI",
    shippingAddress: "102 Fashion Street, Green Park, New Delhi - 110016",
    status: "Delivered",
    userEmail: "customer1@scatch.local",
    estimatedDelivery: "2026-10-01"
  },
  {
    id: "ORD-98422",
    date: "2026-10-01",
    items: [
      {
        id: 2,
        name: "Women Floral Printed Anarkali Kurta Set",
        brand: "Anouk",
        price: 1499,
        quantity: 1,
        selectedSize: "M",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      }
    ],
    totalAmount: 1499,
    paymentMethod: "Cash on Delivery",
    shippingAddress: "45 Promenade Boulevard, Bandra West, Mumbai - 400050",
    status: "Processing",
    userEmail: "customer2@scatch.local",
    estimatedDelivery: "2026-10-04"
  }
];

let ordersStore = (() => {
  try {
    const saved = localStorage.getItem("scatch_orders");
    return saved ? JSON.parse(saved) : MOCK_ORDERS;
  } catch (e) {
    return MOCK_ORDERS;
  }
})();

const saveOrders = (orders) => {
  ordersStore = orders;
  localStorage.setItem("scatch_orders", JSON.stringify(orders));
};

export const orderService = {
  create: async (orderData) => {
    const newOrder = {
      id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
      date: new Date().toISOString().split("T")[0],
      status: "Placed",
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      ...orderData,
    };
    const updated = [newOrder, ...ordersStore];
    saveOrders(updated);
    return newOrder;
  },

  getUserOrders: async (email) => {
    if (!email) return ordersStore;
    return ordersStore.filter((o) => o.userEmail === email || !o.userEmail);
  },

  getById: async (id) => {
    return ordersStore.find((o) => o.id === id);
  },

  getAllAdmin: async () => {
    return ordersStore;
  },

  updateStatus: async (id, newStatus) => {
    const updated = ordersStore.map((o) => {
      if (o.id === id) {
        return { ...o, status: newStatus };
      }
      return o;
    });
    saveOrders(updated);
    return updated.find((o) => o.id === id);
  },
};
