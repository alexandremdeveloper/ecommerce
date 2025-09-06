import React from 'react';
import ProductCard from '../ProductCard/ProductCard';

// Exemplo de produtos mockados
const products = [
  { id: 1, name: 'Produto 1', price: 99.99 },
  { id: 2, name: 'Produto 2', price: 149.99 },
  { id: 3, name: 'Produto 3', price: 199.99 },
];

const ProductList = () => (
  <section>
    <h2>Produtos</h2>
    <div style={{ display: 'flex', gap: '1rem' }}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </section>
);

export default ProductList;