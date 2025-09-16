import React, { useEffect, useState } from 'react';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)',
      gap: '20px',
      padding: '20px'
    }}>
      {products.map(product => (
        <div
          key={product.id}
          style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            transition: 'transform 0.2s',
            background: '#fff'
          }}
          className="product-card"
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: '80px',
              height: '80px',
              objectFit: 'contain',
              transition: 'transform 0.2s'
            }}
            className="product-image"
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.2)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          />
          <h4 style={{ fontSize: '1rem', margin: '10px 0' }}>{product.title}</h4>
          <p style={{ color: '#1976d2', fontWeight: 'bold' }}>R$ {product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;