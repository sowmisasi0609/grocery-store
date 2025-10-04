import React from "react";

const ProductCard = ({ name, price, discount, availability, image }) => {
  return (
    <div className="card">
      <img src={image} alt={name} className="product-img" />

      <h3>{name}</h3>

      <p>
        <b>₹{price}</b>{" "}
        {discount > 0 && (
          <span style={{ color: "red" }}> (-₹{discount} Off)</span>
        )}
      </p>

      {/* Conditional Rendering */}
      {availability ? (
        <p style={{ color: "green" }}>In Stock</p>
      ) : (
        <p style={{ color: "gray" }}>Out of Stock</p>
      )}

      {discount > 0 && <span className="badge">On Sale</span>}
    </div>
  );
};

export default ProductCard;
