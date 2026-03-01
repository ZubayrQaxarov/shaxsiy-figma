import React from 'react';
import './Hero.css';

const Hero = ({ title, subtitle, description }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h4>{subtitle || "Healthy & Tasty Food"}</h4>
        <h1>{title || "The Perfect Space to Enjoy Fantastic Food"}</h1>
        <p>{description || "Festive dining at TasteNest where we use the very best produce."}</p>
        <div className="hero-btns">
          <button className="btn-primary">Order Now</button>
          <button className="btn-secondary">Play Video</button>
        </div>
      </div>
      <div className="hero-image">
        <img src="/images/hero-food.png" alt="Hero Food" />
      </div>
    </section>
  );
};
export default Hero;