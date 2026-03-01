import React from 'react';
import './Reservation.css';

const Reservation = () => {
  return (
    <section className="reservation-container">
      <div className="reservation-box">
        <div className="res-title">
          <h2>RESERVE A TABLE</h2>
          <p>Book your table for an amazing dinner</p>
        </div>
        <div className="res-fields">
          <input type="text" placeholder="Full Name" />
          <input type="number" placeholder="Person" />
          <input type="date" />
          <button className="book-btn">BOOK NOW</button>
        </div>
      </div>
    </section>
  );
};
export default Reservation;