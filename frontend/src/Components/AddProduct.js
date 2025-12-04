import React, { useState } from "react";
import axios from "axios";
import "./AddProduct.css";

export default function AddProduct({ onClose, refresh }) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [details, setDetails] = useState("");
  const [images, setImages] = useState([]); // will store File objects

  const handleFileChange = (e) => {
    setImages([...e.target.files]); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("username", username);
      formData.append("price", price);
      formData.append("type", type);
      formData.append("details", details);

      // append each image file to FormData
      images.forEach((file) => formData.append("images", file));

      await axios.post("http://localhost:5000/products/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      refresh();
      onClose();
    } catch (err) {
      console.error("Error uploading product:", err);
      alert("Failed to upload product");
    }
  };

  return (
    <div className="popup">
      <div className="popup-box">
        <h3>Add Your Product</h3>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="Your Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            placeholder="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="">Select Type</option>
            <option value="bike">Bike</option>
            <option value="car">Car</option>
            <option value="mobile">Mobile</option>
            <option value="laptop">Laptop</option>
            <option value="kitchen">Kitchen</option>
            <option value="house">House</option>
            <option value="truck">Truck</option>
            <option value="fish_tank">Fish Tank</option>
            <option value="others">Others</option>
          </select>
          <textarea
            placeholder="Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            required
          />

          <label>Upload Images (max 5):</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
          />

          <div className="btns">
            <button type="submit">Submit</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
