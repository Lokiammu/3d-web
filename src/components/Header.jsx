import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-left">
          <a href="#about" className="nav-link ">About</a>
          <a href="#contact" className="nav-link ">Contact</a>
        </div>
        
        <div className="nav-center">
          <div className="logo">
            <h1>SUMMR STICK</h1>
            <span className="logo-subtitle">Sun Protection</span>
          </div>
        </div>
        
        <div className="nav-right">
          <a href="#buy-now" className="nav-link buy-now">Buy Now</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
