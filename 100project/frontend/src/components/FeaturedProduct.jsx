import React from 'react';
import './FeaturedProduct.css';

const FeaturedProduct = ({ image, name, price }) => (
  <div className="featured-card">
    <div className="featured-image-container">
      <img
        src={image}
        alt={name}
        className="featured-image"
      />
    </div>
    <div className="featured-name">{name}</div>
    <div className="featured-price">₱{price}</div>
  </div>
);

export default FeaturedProduct;
