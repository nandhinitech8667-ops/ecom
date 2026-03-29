import "./Products.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import trunkBlack from "../assets/products/trunk-black.jpg";
import briefGrey from "../assets/products/brief-grey.jpg";
import boxerBlue from "../assets/products/boxer-blue.jpg";
import trunkNavy from "../assets/products/trunk-navy.jpg";
import briefPack from "../assets/products/brief-pack.jpg";

const products = [
  {
    id: 1,
    name: "UltraSoft Cotton Trunks",
    brand: "InnerHub",
    price: 799,
    oldPrice: 1199,
    img: trunkBlack,
    rating: 4.5,
  },
  {
    id: 2,
    name: "Premium Stretch Briefs",
    brand: "InnerHub",
    price: 699,
    oldPrice: 999,
    img: briefGrey,
    rating: 4.3,
  },
  {
    id: 3,
    name: "Comfort Fit Boxer Shorts",
    brand: "InnerHub",
    price: 899,
    oldPrice: 1299,
    img: boxerBlue,
    rating: 4.6,
  },
  {
    id: 4,
    name: "Everyday Cotton Briefs (Pack of 3)",
    brand: "InnerHub",
    price: 999,
    oldPrice: 1499,
    img: briefPack,
    rating: 4.4,
  },
  {
    id: 5,
    name: "Premium Modal Trunks",
    brand: "InnerHub",
    price: 1099,
    oldPrice: 1699,
    img: trunkNavy,
    rating: 4.7,
  },
];

export default function Products() {
  const navigate = useNavigate();

  const [addedId, setAddedId] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  // 🔥 load wishlist
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(data);
  }, []);

  // 🛒 ADD TO CART
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(p => p.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // 🔥 animation trigger
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 500);
  };

  // ❤️ TOGGLE WISHLIST
  const toggleWishlist = (product) => {
    let updated;

    if (wishlist.some(p => p.id === product.id)) {
      updated = wishlist.filter(p => p.id !== product.id);
    } else {
      updated = [...wishlist, product];
    }

    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  // ❤️ check
  const isWishlisted = (id) => {
    return wishlist.some(p => p.id === id);
  };

  return (
    <section id="products" className="products-section">
      <h2 className="products-title">Men's Innerwear Collection</h2>

      <div className="products-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>

            {/* IMAGE */}
            <div
              className="product-image"
              onClick={() => navigate(`/product/${item.id}`)}
              style={{ cursor: "pointer" }}
            >
              <img src={item.img} alt={item.name} />

              <div className="discount-badge">
                {Math.round(
                  ((item.oldPrice - item.price) / item.oldPrice) * 100
                )}
                % OFF
              </div>

              <div className="image-overlay">
                <button
                  className="quick-buy"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/checkout");
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>

            {/* INFO */}
            <div className="product-info">
              <p className="brand">{item.brand}</p>
              <h3>{item.name}</h3>

              <div className="price-row">
                <span className="price">₹{item.price}</span>
                <span className="old-price">₹{item.oldPrice}</span>
              </div>

              <div className="rating">⭐ {item.rating}</div>

              {/* 🔥 ACTION BUTTONS */}
              <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>

                {/* 🛒 CART */}
                <button
                  className={addedId === item.id ? "added" : ""}
                  onClick={() => addToCart(item)}
                >
                  {addedId === item.id ? "✔ Added" : "🛒 Add"}
                </button>

                {/* ❤️ WISHLIST */}
                <button onClick={() => toggleWishlist(item)}>
                  {isWishlisted(item.id) ? "💔 Remove" : "❤️ Wishlist"}
                </button>

              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}