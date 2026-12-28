import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ShopProvider, useShop } from "./context/ShopContext";
import { useAuth } from "./hooks/useAuth";

// Components
import Sidebar from "./components/Sidebar";
import TopHeader from "./components/TopHeader";
import Footer from "./components/Footer";
import ProductQuickView from "./components/ProductQuickView";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

// Public Landing & Auth Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Customer Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import AdminOrders from "./pages/admin/Orders";
import AdminUsers from "./pages/admin/Users";

// Toast helper inside Provider
const ToastNotification = () => {
  const { toastMessage } = useShop();
  if (!toastMessage) return null;

  return (
    <div className={`toast-notification ${toastMessage.type}`}>
      <span>{toastMessage.text}</span>
    </div>
  );
};

// Shell for authenticated store pages
const StoreLayout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="dashboard-app-layout">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <div className="main-content-wrapper">
        <TopHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <div className="page-body-container">{children}</div>
        <Footer />
      </div>
      <ProductQuickView />
    </div>
  );
};

function AppContent() {
  const { user } = useAuth();

  return (
    <>
      <Routes>
        {/* Public Full-Screen Landing & Auth Routes */}
        <Route
          path="/"
          element={
            user ? (
              <StoreLayout>
                <Home />
              </StoreLayout>
            ) : (
              <Landing />
            )
          }
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/" replace /> : <Register />}
        />

        {/* Protected Customer Store Routes */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <Products />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <ProductDetails />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <Cart />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <Checkout />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <Orders />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders/:id"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <OrderDetails />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <Profile />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <About />
              </StoreLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <StoreLayout>
                <Contact />
              </StoreLayout>
            </ProtectedRoute>
          }
        />

        {/* Admin Portal Routes (visible & accessible only to admin) */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <StoreLayout>
                <AdminDashboard />
              </StoreLayout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <AdminRoute>
              <StoreLayout>
                <AdminProducts />
              </StoreLayout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/add-product"
          element={
            <AdminRoute>
              <StoreLayout>
                <AddProduct />
              </StoreLayout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/edit-product/:id"
          element={
            <AdminRoute>
              <StoreLayout>
                <EditProduct />
              </StoreLayout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <StoreLayout>
                <AdminOrders />
              </StoreLayout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <AdminRoute>
              <StoreLayout>
                <AdminUsers />
              </StoreLayout>
            </AdminRoute>
          }
        />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ToastNotification />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <ShopProvider>
        <Router>
          <AppContent />
        </Router>
      </ShopProvider>
    </AuthProvider>
  );
}

export default App;
