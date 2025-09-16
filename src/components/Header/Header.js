import React from 'react';
import { Link } from 'react-router-dom';
import imageMenu from '../../assets/image-menu.png';

const Header = () => (
  <header className="custom-header">
    <div className="header-content">
      <div className="logo-area">
        <img src={imageMenu} alt="Logo" className="menu-image" />
        <span className="brand">flower<span className="brand-bold">obsession</span></span>
      </div>
      <nav className="nav-links">
        <Link to="/">HOME</Link>
        <Link to="/products">PRODUTOS</Link>
        <Link to="/cart">CARRINHO</Link>
        <Link to="/login">LOGIN</Link>
      </nav>
      <button className="vip-btn">I'M VIP</button>
    </div>
  </header>
);

export default Header;