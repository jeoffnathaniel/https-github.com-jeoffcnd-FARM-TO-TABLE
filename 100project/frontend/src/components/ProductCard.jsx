import React from "react";
import "./ProductCard.css";



const ProductCard = ({ name, price, url, stock, category, addToCart }) => {
  return (
    <div className="product-card">
      <img src={url} alt={name} className="product-image" />

      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name">{name}</h3>
          <span className="product-category">{category}</span>
        </div>

        <p className="product-stock">STOCK: {stock}</p>

        <div className="product-footer">
          <p className="product-price">${price}</p>
          <button className="product-button" onClick={() => addToCart({ name, price })}>
            add to cart!
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
