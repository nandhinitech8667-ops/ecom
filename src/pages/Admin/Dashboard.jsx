import { motion } from "framer-motion";

export default function Dashboard() {
  const cards = [
    { title: "Orders", value: "120" },
    { title: "Revenue", value: "₹45,000" },
    { title: "Users", value: "80" },
    { title: "Cart Active", value: "25" }
  ];

  return (
    <div>
      <h1 style={{ marginBottom: "30px" }}>Dashboard 🚀</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))",
        gap: "20px"
      }}>
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              padding: "20px",
              borderRadius: "12px",
              color: "#fff",
              boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
            }}
          >
            <h3>{card.title}</h3>
            <h2>{card.value}</h2>
          </motion.div>
        ))}
      </div>
    </div>
  );
}