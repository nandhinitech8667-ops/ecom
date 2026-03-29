import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiSearch, FiUser, FiShoppingBag } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Handle user click
  const handleUserClick = () => {
    if (user) {
      alert(`Logged in as ${user.phone}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <div className="logo" onClick={() => navigate("/")}>
          InnerHub
        </div>

        {/* DESKTOP MENU */}
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Shop</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* RIGHT SIDE ICONS */}
        <div className="nav-icons">

          <FiSearch />

          {/* 👤 USER */}
          <FiUser onClick={handleUserClick} style={{ cursor: "pointer" }} />

          {/* 🛒 CART */}
          <FiShoppingBag
            onClick={() => navigate("/cart")}
            style={{ cursor: "pointer" }}
          />

          {/* 🧑‍💼 ADMIN */}
          <button
            onClick={() => navigate("/admin/orders")}
            style={{ marginLeft: "10px" }}
          >
            Admin
          </button>

        </div>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${open ? "show" : ""}`}>

        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/products" onClick={() => setOpen(false)}>Shop</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

        {/* Mobile Cart */}
        <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>

        {/* Mobile Admin */}
        <Link to="/admin/orders" onClick={() => setOpen(false)}>Admin</Link>

      </div>
    </header>
  );
}