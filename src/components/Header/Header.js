import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    <header style={{ padding: '1rem', background: '#1976d2', color: '#fff' }}>
    <nav>
      <Link to="/" style={{ color: '#fff', marginRight: '1rem' }}>Home</Link>
      <Link to="/products" style={{ color: '#fff', marginRight: '1rem' }}>Produtos</Link>
      <Link to="/cart" style={{ color: '#fff', marginRight: '1rem' }}>Carrinho</Link>
      <Link to="/login" style={{ color: '#fff' }}>Login</Link>
    </nav>
  </header>
}

export default Header;