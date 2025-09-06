import React from 'react';

const ProductCard = ({ product }) => (
  <div style={{ border: '1px solid #ccc', padding: '1rem', width: '200px' }}>
    <h3>{product.name}</h3>
    <p>Preço: R$ {product.price.toFixed(2)}</p>
    <button>Ver detalhes</button>
  </div>
);

export default ProductCard;