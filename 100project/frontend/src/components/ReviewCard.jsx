import React from "react";
import "./ReviewCard.css";

const ReviewCard = ({ name, review, rating, avatar }) => (
    <div className="review-card-container">
  <div className="review-card">
    <div className="review-header">
      <div className="review-avatar">
        <img src={avatar} alt="avatar" className="review-avatar-img" />
      </div>
      <span className="review-name">{name}</span>
      <div className="review-stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < rating ? "star filled" : "star"}>★</span>
        ))}
      </div>
    </div>
    <div className="review-text">{review}</div>
  </div>
  </div>
);

export default ReviewCard;