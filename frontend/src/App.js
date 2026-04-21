import React, { useEffect, useState } from "react";
import API from "./api";

function App() {
  const [items, setItems] = useState([]);
  
  // 1. Updated initial state to include brand and inStock
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    quantity: "",
    status: "",
    brand: "",
    inStock: true // default value matching your schema
  });

  const getItems = async () => {
    try {
      const res = await API.get("/");
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  useEffect(() => {
    getItems();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    // Handle checkbox specifically for boolean fields like inStock
    setForm({ 
      ...form, 
      [name]: type === "checkbox" ? checked : value 
    });
  };

  const addItem = async () => {
    try {
      await API.post("/", form);
      getItems();
      // Clear form after adding
    } catch (err) {
      alert("Error adding item: " + err.response?.data?.message || err.message);
    }
  };

  const deleteItem = async (id) => {
    await API.delete(`/${id}`);
    getItems();
  };

  const updateItem = async (id) => {
    // 2. Updated prompts to include brand and inStock
    const name = prompt("Enter name:");
    const price = prompt("Enter price:");
    const category = prompt("Enter category:");
    const description = prompt("Enter description:");
    const quantity = prompt("Enter quantity:");
    const status = prompt("Enter status:");
    const brand = prompt("Enter brand:");
    const inStock = window.confirm("Is it in stock?");

    await API.put(`/${id}`, {
      name,
      price,
      category,
      description,
      quantity,
      status,
      brand,
      inStock
    });
    getItems();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Item Manager</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="price" placeholder="Price" type="number" onChange={handleChange} />
        <input name="category" placeholder="Category" onChange={handleChange} />
        <input name="description" placeholder="Description" onChange={handleChange} />
        <input name="quantity" placeholder="Quantity" type="number" onChange={handleChange} />
        <input name="status" placeholder="Status" onChange={handleChange} />
        
        {/* 3. Added new input fields for Brand and inStock */}
        <input name="brand" placeholder="Brand" onChange={handleChange} />
        <label>
          <input name="inStock" type="checkbox" checked={form.inStock} onChange={handleChange} />
          In Stock
        </label>
        
        <button onClick={addItem}>Add Item</button>
      </div>

      <hr />

      {items.map((item) => (
        <div key={item._id} style={{ borderBottom: "1px solid #ccc", padding: "10px 0" }}>
          <p>
            <strong>{item.name}</strong> ({item.brand}) - ${item.price} 
            <br />
            Qty: {item.quantity} | {item.inStock ? "✅ In Stock" : "❌ Out of Stock"}
          </p>
          <button onClick={() => updateItem(item._id)}>Update</button>
          <button onClick={() => deleteItem(item._id)} style={{ marginLeft: "10px", color: "red" }}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;