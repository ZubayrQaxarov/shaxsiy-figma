import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h2 className="footer-logo">TasteNest</h2>
          <p>The best dining experience with the freshest ingredients.</p>
          <div className="social-icons">
            <FaFacebookF /> <FaTwitter /> <FaInstagram />
          </div>
        </div>
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul><li>Menu</li><li>About</li><li>Contact</li></ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>Tashkent, UZ</p>
          <p>+998 90 123 45 67</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 TasteNest. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
export default Footer;