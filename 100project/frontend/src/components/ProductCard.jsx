import React from "react";
import "./ProductCard.css";

const ProductCard = ({ productName, productPrice, productImage, productQuantity, productType, addToCart }) => {

  console.log('Received productType:', productType); // 1 2 naman nilalabas 
  // determine the category (type)
  // hindi nagana
  // JOKE NAGANA NA 
  let category;
  if (productType === 1) {
    category = "Crop";
  } else {
    category = "Poultry";
  }

  // Determine product name style
  const productNameStyle = productName.length > 10 ? { fontSize: '16px' } : {};

  return (
    <div className="product-card">
      <img
        src={productImage}
        alt={productName}
        className="product-image"
      />

      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name" style={productNameStyle}>{productName}</h3>
          
          {/* if equal sa 1, crop. else equal sa poultry (for css) */}
          <span className={productType === 1 ? "product-category crop" : "product-category poultry"}>
  {category}
</span>

        </div>

        <p className="product-stock">STOCK: {productQuantity}</p>

        <div className="product-footer">
          <p className="product-price">₱{productPrice}</p>
          <button
            className="product-button"
            onClick={() => addToCart({ productName, productPrice })}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;