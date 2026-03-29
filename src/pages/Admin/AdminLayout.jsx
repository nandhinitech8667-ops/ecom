import { Link, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminLayout() {
  const location = useLocation();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0f172a" }}>

      {/* SIDEBAR */}
      <motion.div
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "240px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          padding: "20px",
          color: "#fff"
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>⚡ Admin</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          
          {/* ✅ ONLY THESE TWO */}
          <NavItem to="/admin/products" label="📦 Products" active={location.pathname.includes("products")} />
          <NavItem to="/admin/cart" label="🛒 Cart" active={location.pathname.includes("cart")} />

        </nav>
      </motion.div>

      {/* CONTENT WITH ANIMATION */}
      <div style={{ flex: 1, padding: "30px", color: "#fff" }}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}

function NavItem({ to, label, active }) {
  return (
    <Link to={to} style={{ textDecoration: "none" }}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          padding: "12px",
          borderRadius: "10px",
          cursor: "pointer",
          color: "#fff",
          background: active ? "#6366f1" : "transparent",
          transition: "0.3s"
        }}
      >
        {label}
      </motion.div>
    </Link>
  );
}