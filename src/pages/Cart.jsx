import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/Api";
import "./Cart.css";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");

  const navigate = useNavigate();

  // ✅ LOGIN CHECK
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      setShowLogin(true);
      return;
    }

    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    if (storedCart.length > 0) {
      API.post("/cart/save", {
        phone: user.phone,
        items: storedCart
      }).catch(() => {});
    }

  }, []);

  // ✅ LOGIN HANDLER
  const handleLogin = () => {
    if (!phoneInput) return;

    localStorage.setItem("user", JSON.stringify({ phone: phoneInput }));
    setShowLogin(false);
    setPhoneInput("");
  };

  // 🔐 LOGOUT CONFIRM
  const handleLogoutConfirm = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (phoneInput === user?.phone) {
      localStorage.removeItem("user");
      setShowLogout(false);
      navigate("/");
    } else {
      alert("Wrong phone number ❌");
    }
  };

  // 🔄 UPDATE QTY
  const updateQuantity = (index, type) => {
    const updatedCart = [...cart];

    if (type === "inc") updatedCart[index].quantity += 1;
    if (type === "dec" && updatedCart[index].quantity > 1)
      updatedCart[index].quantity -= 1;

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // ❌ REMOVE ITEM
  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // 💰 TOTAL
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i} className="cart-item">
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>

              <div>
                <button onClick={() => updateQuantity(i, "dec")}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(i, "inc")}>+</button>
              </div>

              <button onClick={() => removeItem(i)}>Remove</button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <button onClick={() => navigate("/checkout")}>
            Proceed to Checkout →
          </button>

          <button onClick={() => setShowLogout(true)}>
            Exit Cart 🔒
          </button>
        </>
      )}

      {/* 🔐 LOGIN MODAL */}
      {showLogin && (
        <div className="modal">
          <div className="modal-box">
            <h3>Login 🔐</h3>
            <input
              placeholder="Enter phone number"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
            <button onClick={handleLogin}>Login</button>
          </div>
        </div>
      )}

      {/* 🔐 LOGOUT MODAL */}
      {showLogout && (
        <div className="modal">
          <div className="modal-box">
            <h3>Confirm Exit 🔒</h3>
            <input
              placeholder="Enter phone number"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
            <button onClick={handleLogoutConfirm}>Confirm</button>
          </div>
        </div>
      )}
    </div>
  );
}