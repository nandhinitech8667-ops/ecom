import { useEffect, useState } from "react";
import API from "../../services/Api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch orders
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/order/admin");

      console.log("API DATA:", res.data); // 🔥 debug

      setOrders(res.data || []);
    } catch (err) {
      console.error("FETCH ERROR:", err);
      alert("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await API.put("/order/status", { orderId, status });
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  // 🔥 LOADING
  if (loading) return <h2>Loading...</h2>;

  // 🔥 EMPTY
  if (!orders || orders.length === 0) {
    return <h2>No Orders Found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Orders 📦</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ddd",
            marginBottom: "15px",
            padding: "10px"
          }}
        >
          <p><b>Order ID:</b> {order._id}</p>
          <p><b>Phone:</b> {order.phone}</p>
          <p><b>Total:</b> ₹{order.total}</p>
          <p><b>Status:</b> {order.status}</p>
          <p><b>Tracking:</b> {order.trackingId}</p>

          {/* ITEMS */}
          {order.items && order.items.map((item, i) => (
            <div key={i} style={{ marginLeft: "20px" }}>
              <p>Product: {item.productId}</p>
              <p>Qty: {item.quantity}</p>
              <p>Price: ₹{item.price}</p>
            </div>
          ))}

          {/* STATUS BUTTONS */}
          <div style={{ marginTop: "10px" }}>
            <button onClick={() => updateStatus(order._id, "Processing")}>
              Processing
            </button>

            <button onClick={() => updateStatus(order._id, "Shipped")}>
              Shipped
            </button>

            <button onClick={() => updateStatus(order._id, "Cancelled")}>
              Cancel
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}