import React from 'react';
import { Link } from 'react-router-dom';
import { BsCart3 } from 'react-icons/bs'; 
import { HiOutlineMenuAlt3 } from 'react-icons/hi'; 
import { RiArrowDownSLine } from 'react-icons/ri'; 
import './Header.css';

const Header = () => {
  return (
    <header className="main-header">
      <div className="header-container">
    
        <div className="logo-box">
          <Link to="/">
            <img src="/images/tastenest-logo.png" alt="TasteNest" className="main-logo" />
          </Link>
        </div>

    
        <nav className="navbar-menu">
          <ul className="nav-items">
            <li>
              <Link to="/">Home <RiArrowDownSLine className="drop-icon" /></Link>
            </li>
            <li><Link to="/about">About Us</Link></li>
            <li>
              <Link to="/shop">Shop <RiArrowDownSLine className="drop-icon" /></Link>
            </li>
            <li>
              <Link to="/blog">Blog <RiArrowDownSLine className="drop-icon" /></Link>
            </li>
            <li>
              <Link to="/pages">Pages <RiArrowDownSLine className="drop-icon" /></Link>
            </li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>


        <div className="header-actions">
          <div className="cart-container">
            <BsCart3 className="shop-cart-icon" />
            <span className="cart-badge">0</span>
          </div>
          <button className="contact-us-btn">Contact Us</button>
          <div className="mobile-menu-trigger">
            <HiOutlineMenuAlt3 />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;