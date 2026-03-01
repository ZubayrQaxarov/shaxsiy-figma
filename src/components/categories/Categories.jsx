import React from 'react';
import './Categories.css';

const Categories = ({ items }) => {
  return (
    <section className="categories">
      {items.map((cat) => (
        <div key={cat.id} className="cat-card">
          <img src={cat.img} alt={cat.title} />
          <div className="cat-info">
            <h3>{cat.title}</h3>
          </div>
        </div>
      ))}
    </section>
  );
};
export default Categories;