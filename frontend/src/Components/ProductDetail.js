import React from "react";
import "./ProductDetail.css";

export default function ProductDetail({ product, goBack }) {
  return (
    <div className="detail-container">
      <button className="back-btn" onClick={goBack}>← Back</button>
      <div className="detail-box">
        <div className="image-gallery">
          {product.images.map((img, i) => (
            <img key={i} src={img} alt={product.name} />
          ))}
        </div>
        <div className="detail-info">
          <h2>{product.name}</h2>
          <p><b>Seller:</b> {product.username}</p>
          <p><b>Price:</b> ₹{product.price}</p>
          <p><b>Type:</b> {product.type}</p>
          <p>{product.details}</p>
        </div>
      </div>
    </div>
  );
}
