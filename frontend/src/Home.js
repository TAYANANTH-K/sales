import React, { useEffect, useState } from "react";
import axios from "axios";
import AddProduct from "./Components/AddProduct"
import ProductDetail from "./Components/ProductDetail";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/products").then((res) => setProducts(res.data));
  }, []);

  const filtered = products.filter((p) => {
    const matchType = filter === "all" || p.type === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  if (selected) return <ProductDetail product={selected} goBack={() => setSelected(null)} />;

  return (
    <div className="home-container">
      <header className="top-bar">
        <h2>Local Sale</h2>
        <div className="top-right">
          <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="bike">Bike</option>
            <option value="car">Car</option>
            <option value="mobile">Mobile</option>
            <option value="laptop">Laptop</option>
            <option value="kitchen">Kitchen</option>
            <option value="fish_tank">Fish Tank</option>
            <option value="house">House</option>
            <option value="truck">Truck</option>
            <option value="others">Others</option>
          </select>
          <button className="add-btn" onClick={() => setShowAdd(true)}>Add Your</button>
          <button className="profile-btn">Profile</button>
        </div>
      </header>

      {showAdd && <AddProduct onClose={() => setShowAdd(false)} refresh={() => window.location.reload()} />}

      <div className="products-grid">
        {filtered.map((item) => (
          <div key={item._id} className="product-card" onClick={() => setSelected(item)}>
            <img src={item.images?.[0]} alt={item.name} />
            <h3>{item.name}</h3>
            <p><b>₹{item.price}</b></p>
            <p>{item.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
