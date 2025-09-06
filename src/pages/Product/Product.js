import React from 'react';
import { useParams } from 'react-router-dom';

const products = [
  { id: 1, name: 'Produto 1', price: 99.99, description: 'Descrição do Produto 1' },
  { id: 2, name: 'Produto 2', price: 149.99, description: 'Descrição do Produto 2' },
  { id: 3, name: 'Produto 3', price: 199.99, description: 'Descrição do Produto 3' },
];

const Product = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) return <p>Produto não encontrado.</p>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>Preço: R$ {product.price.toFixed(2)}</p>
      <p>{product.description}</p>
      <button>Adicionar ao carrinho</button>
    </div>
  );
};

export default Product;