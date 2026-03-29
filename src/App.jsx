import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";

/* PUBLIC */
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart";

/* ADMIN */
import AdminLayout from "./pages/Admin/AdminLayout";
import Dashboard from "./pages/Admin/Dashboard";
import AddProduct from "./pages/Admin/Addproduct";
import ProductsList from "./pages/Admin/ProductsList";
import Orders from "./pages/Admin/Orders";
import AdminCart from "./pages/Admin/AdminCart";
import Tracking from "./pages/Admin/Tracking";
import AdminLogin from "./pages/Admin/Login"; // ✅ FIX 1

function App() {
  const location = useLocation();

  // 🔥 Hide navbar in admin panel
  const isAdmin = location.pathname.startsWith("/admin");

  // 🔐 Admin protection
  const AdminRoute = ({ children }) => {
    const admin = localStorage.getItem("admin");

    return admin ? children : <Navigate to="/admin/login" />; // ✅ FIX 2
  };

  return (
    <>
      {/* ✅ Hide Navbar in admin */}
      {!isAdmin && <Navbar />}

      <main>
        <Routes>

          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />

          {/* 🔐 ADMIN LOGIN */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* 🔥 ADMIN PANEL */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="products" element={<ProductsList />} />
            <Route path="orders" element={<Orders />} />
            <Route path="cart" element={<AdminCart />} />
            <Route path="tracking" element={<Tracking />} />
          </Route>

        </Routes>
      </main>
    </>
  );
}

export default App;