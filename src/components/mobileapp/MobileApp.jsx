import React from 'react';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import './MobileApp.css';

const MobileApp = () => {
  return (
    <section className="mobile-app">
      <div className="app-card">
        <div className="app-text">
          <h4>Download App</h4>
          <h2>Manage Your Restaurant Anytime! Anywhere!</h2>
          <div className="app-store-btns">
            <button className="store-btn"><FaApple /> App Store</button>
            <button className="store-btn dark"><FaGooglePlay /> Play Store</button>
          </div>
        </div>
        <div className="app-img">
          <img src="/images/phone-mockup.png" alt="Mobile App" />
        </div>
      </div>
    </section>
  );
};
export default MobileApp;