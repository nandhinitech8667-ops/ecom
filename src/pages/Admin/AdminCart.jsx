import { useEffect, useState } from "react";
import API from "../../services/Api";
import { motion } from "framer-motion";

export default function AdminCart() {
  const [carts, setCarts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchCart();
    fetchOrders();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart/admin");
      setCarts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await API.get("/order/admin");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px"
    }}>

      {/* 🛒 LEFT SIDE - CART */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={panelStyle}
      >
        <h2>🛒 Cart Data</h2>

        {carts.length === 0 ? (
          <p>No cart data</p>
        ) : (
          carts.map((cart, i) => (
            <div key={i} style={cardStyle}>
              <p><b>User:</b> {cart.phone}</p>

              {cart.items.map((item, j) => (
                <div key={j}>
                  <p>{item.name}</p>
                  <p>Qty: {item.quantity}</p>
                </div>
              ))}
            </div>
          ))
        )}
      </motion.div>

      {/* 📦 RIGHT SIDE - ORDERS */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={panelStyle}
      >
        <h2>📦 Orders</h2>

        {orders.length === 0 ? (
          <p>No orders</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} style={cardStyle}>
              <p><b>Phone:</b> {order.phone}</p>
              <p><b>Status:</b> {order.status}</p>
              <p><b>Total:</b> ₹{order.total}</p>

              {/* 🔥 CLICK ACTION */}
              <button
                onClick={() => alert(`Order ID: ${order._id}`)}
                style={btnStyle}
              >
                View Details
              </button>
            </div>
          ))
        )}
      </motion.div>

    </div>
  );
}

/* 🎨 STYLES */
const panelStyle = {
  background: "rgba(255,255,255,0.05)",
  padding: "20px",
  borderRadius: "12px",
  backdropFilter: "blur(10px)",
  color: "#fff"
};

const cardStyle = {
  background: "#1e293b",
  padding: "15px",
  margin: "10px 0",
  borderRadius: "10px"
};

const btnStyle = {
  marginTop: "10px",
  padding: "6px 12px",
  background: "#6366f1",
  border: "none",
  color: "#fff",
  borderRadius: "6px",
  cursor: "pointer"
};