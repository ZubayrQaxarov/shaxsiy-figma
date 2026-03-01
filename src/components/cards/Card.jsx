import React from 'react';
import { Link } from 'react-router-dom';
import { AiFillStar } from 'react-icons/ai';
import { BsCartPlus } from 'react-icons/bs';
import './Card.css';

const Card = ({ item }) => {
  return (
    <Link to={`/product/${item.id}`} className="card-link">
      <div className="food-card">
        <div className="card-img-box">
          <img src={item.image} alt={item.name} />
          <span className="price-badge">${item.price}</span>
        </div>
        <div className="card-content">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <AiFillStar key={i} color={i < item.rating ? "#ffb800" : "#ddd"} />
            ))}
          </div>
          <h3>{item.name}</h3>
          <div className="card-foot">
            <p>Delicious Taste</p>
            <button className="add-cart-btn"><BsCartPlus /></button>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default Card;