import { useState } from "react";
import API from "../../services/Api";

export default function Tracking() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState("");

  const updateTracking = async () => {
    await API.put(`/admin/tracking/${orderId}`, { status });
    alert("Tracking updated 🚚");
  };

  return (
    <div>
      <h2>Tracking 🚚</h2>

      <input
        placeholder="Order ID"
        onChange={(e) => setOrderId(e.target.value)}
      />

      <input
        placeholder="Status"
        onChange={(e) => setStatus(e.target.value)}
      />

      <button onClick={updateTracking}>
        Update
      </button>
    </div>
  );
}