import React from 'react';
import './Chefs.css';

const Chefs = ({ list }) => {
  return (
    <section className="chefs-section">
      <h2 className="section-title">Meet Our Experts</h2>
      <div className="chefs-grid">
        {list.map(chef => (
          <div key={chef.id} className="chef-card">
            <div className="chef-img-wrapper">
              <img src={chef.img} alt={chef.name} />
              <span className="expert-tag">Expert</span>
            </div>
            <h3>{chef.name}</h3>
            <p>{chef.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Chefs;