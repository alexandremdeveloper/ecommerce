import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { FaShoppingCart } from 'react-icons/fa';
import ProductCard from '../../components/ProductCard/ProductCard';

const Products = () => {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState('all');
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  useEffect(() => {
    let url = 'https://fakestoreapi.com/products';
    if (selected !== 'all') {
      url = `https://fakestoreapi.com/products/category/${selected}`;
    }
    fetch(url)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [selected]);

  return (
    <div>
      {/* Submenu de categorias */}
      <nav style={{ display: 'flex', gap: '10px', margin: '20px 0', justifyContent: 'center' }}>
        <button
          className={`category-btn${selected === 'all' ? ' active' : ''}`}
          onClick={() => setSelected('all')}
        >
          Todas
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn${selected === cat ? ' active' : ''}`}
            onClick={() => setSelected(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>
      {/* Grid de produtos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '20px', padding: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ position: 'relative', border: '1px solid #ddd', borderRadius: '8px', padding: '16px', textAlign: 'center', background: '#fff' }}>
            <img src={product.image} alt={product.title} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
            <h4 style={{ fontSize: '1rem', margin: '10px 0' }}>{product.title}</h4>
            <p style={{ color: '#1976d2', fontWeight: 'bold' }}>R$ {product.price}</p>
            <ProductCard className='add-cart-btn icon-cart' key={product.id} product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;