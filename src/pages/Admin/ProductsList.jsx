import { useEffect, useState } from "react";

export default function ProductsList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(data);
  }, []);

  const deleteProduct = (id) => {
    const updated = products.filter(p => p.id !== id);

    localStorage.setItem("products", JSON.stringify(updated));
    setProducts(updated);
  };

  return (
    <div>
      <h2>Products</h2>

      {products.map(p => (
        <div key={p.id}>
          {p.name} - ₹{p.price}
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}