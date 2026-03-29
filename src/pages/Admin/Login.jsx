import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // 🔥 VERY IMPORTANT FIX
  useEffect(() => {
    // remove user login & redirect conflicts
    localStorage.removeItem("user");
    localStorage.removeItem("redirectAfterLogin");
  }, []);

  const handleLogin = () => {
    if (email === "admin@gmail.com" && password === "1234") {

      localStorage.setItem("admin", "true");

      navigate("/admin"); // ✅ go to dashboard

    } else {
      alert("Invalid credentials ❌");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Admin Login 🔐</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}