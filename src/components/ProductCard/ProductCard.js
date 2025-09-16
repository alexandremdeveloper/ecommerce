import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [showPopup, setShowPopup] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000); // Pop-up desaparece após 2s
  };

  return (
    <div className="product-card">
      <button 
        className="add-cart-btn" 
        onClick={handleAddToCart}
        title="Adicionar ao carrinho"
      >
        <FaShoppingCart size={20} />
      </button>
      {showPopup && (
        <div className="cart-popup">
          Item foi adicionado ao carrinho!
        </div>
      )}
    </div>
  );
};

export default ProductCard;