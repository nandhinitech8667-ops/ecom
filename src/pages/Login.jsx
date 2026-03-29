import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/Api";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      if (phone.length < 10) {
        alert("Enter valid phone number");
        return;
      }

      setLoading(true);

      const res = await API.post("/auth/verify-otp", {
        phone: phone.trim()
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));

      // 🔥 redirect logic
      const redirect = localStorage.getItem("redirectAfterLogin");

      if (redirect) {
        localStorage.removeItem("redirectAfterLogin");
        navigate(redirect);
      } else {
        navigate("/checkout");
      }

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      alert("Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login 📱</h2>

      <input
        type="tel"
        placeholder="Enter phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />

      <br /><br />

      {/* ✅ BUTTON ADDED */}
      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          padding: "10px 20px",
          background: "#6366f1",
          color: "#fff",
          border: "none",
          cursor: "pointer"
        }}
      >
        {loading ? "Logging in..." : "Continue"}
      </button>
    </div>
  );
}