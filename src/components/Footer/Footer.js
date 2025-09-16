import React from 'react';

const Footer = () => (
  <footer style={{ padding: '1rem', background: '#fdf6f0', textAlign: 'center' }}>
    <p>&copy; {new Date().getFullYear()} Minha Loja. Todos os direitos reservados.</p>
  </footer>
);

export default Footer;