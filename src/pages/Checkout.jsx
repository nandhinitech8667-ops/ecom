import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/Api";
import "./Checkout.css";

export default function Checkout() {
  const [payment, setPayment] = useState("upi");
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const navigate = useNavigate();

  // ✅ Check login + load cart
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      localStorage.setItem("redirectAfterLogin", "/checkout");
      navigate("/login");
      return;
    }

    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

  }, [navigate]);

  // ✅ totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const codFee = payment === "cod" ? 60 : 0;
  const total = subtotal + codFee;

  // ✅ handle input
  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  // ✅ PLACE ORDER
  const handlePlaceOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        navigate("/login");
        return;
      }

      if (!address.name || !address.phone || !address.address) {
        alert("Please fill address details");
        return;
      }

      if (cart.length === 0) {
        alert("Cart is empty");
        return;
      }

      setLoading(true);

      // 🔥 format items properly
      const formattedItems = cart.map(item => ({
        productId: item.id || item.productId,
        color: item.color || "Default",
        size: item.size || "M",
        quantity: item.quantity || 1,
        price: item.price
      }));

      const totalAmount = formattedItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      await API.post("/order/place", {
        phone: user.phone,
        total: totalAmount,
        items: formattedItems
      });

      alert("Order placed successfully ✅");

      // 🔥 clear cart after order
      localStorage.removeItem("cart");
      setCart([]);

      navigate("/");

    } catch (error) {
      console.error("ORDER ERROR:", error);
      alert("Order failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="checkout">
      <div className="checkout-container">

        {/* LEFT */}
        <div className="checkout-left">

          {/* ADDRESS */}
          <div className="checkout-card">
            <h3>Delivery Address</h3>

            <div className="form-grid">
              <input
                name="name"
                placeholder="Full Name"
                value={address.name}
                onChange={handleChange}
              />
              <input
                name="phone"
                placeholder="Mobile Number"
                value={address.phone}
                onChange={handleChange}
              />
            </div>

            <textarea
              name="address"
              placeholder="Complete Delivery Address"
              value={address.address}
              onChange={handleChange}
            />
          </div>

          {/* PAYMENT */}
          <div className="checkout-card">
            <h3>Payment Method</h3>

            <div
              className={`payment-group ${payment === "upi" ? "active" : ""}`}
              onClick={() => setPayment("upi")}
            >
              <span>UPI</span>
            </div>

            <div
              className={`payment-group ${payment === "card" ? "active" : ""}`}
              onClick={() => setPayment("card")}
            >
              <span>Card</span>
            </div>

            <div
              className={`payment-group ${payment === "cod" ? "active" : ""}`}
              onClick={() => setPayment("cod")}
            >
              <span>Cash on Delivery</span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="checkout-right">
          <div className="summary-card">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            {payment === "cod" && (
              <div className="summary-row">
                <span>COD Fee</span>
                <span>₹60</span>
              </div>
            )}

            <div className="summary-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button
              className="place-order"
              onClick={handlePlaceOrder}
              disabled={loading}
            >
              {loading ? "Placing..." : "Place Order"}
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}