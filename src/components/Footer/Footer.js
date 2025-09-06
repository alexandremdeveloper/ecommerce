import React from 'react';

const Footer = () => (
  <footer style={{ padding: '1rem', background: '#eee', textAlign: 'center' }}>
    <p>&copy; {new Date().getFullYear()} Minha Loja. Todos os direitos reservados.</p>
  </footer>
);

export default Footer;