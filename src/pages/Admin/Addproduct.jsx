import { useState } from "react";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleAdd = () => {
    const newProduct = {
      id: Date.now(),
      name,
      price,
      image: image || "https://via.placeholder.com/150",
      quantity: 1
    };

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.push(newProduct);

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product added ✅");
  };

  return (
    <div>
      <h2>Add Product</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <br /><br />

      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <br /><br />

      <input placeholder="Image URL" onChange={(e) => setImage(e.target.value)} />
      <br /><br />

      <button onClick={handleAdd}>Add Product</button>
    </div>
  );
}