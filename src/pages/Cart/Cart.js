import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, addToCart, updateQuantity } from '../../store/cartSlice';

const Cart = () => {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [confirmId, setConfirmId] = useState(null);

  const handleDecrease = (id) => {
    const item = items.find(i => i.id === id);
    if (item.quantity === 1) {
      setConfirmId(id);
    } else {
      dispatch(updateQuantity({ id, quantity: item.quantity - 1 }));
    }
  };

  const handleIncrease = (id) => {
    const item = items.find(i => i.id === id);
    dispatch(updateQuantity({ id, quantity: item.quantity + 1 }));
  };

  const confirmRemove = (id) => {
    dispatch(removeFromCart(id));
    setConfirmId(null);
  };

  return (
    <div>
      <h2>Carrinho</h2>
      {items.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        <div className='cart-list'>
          <div className="cart-header" style={{ display: 'flex', fontWeight: 'bold', marginBottom: 12 }}>
            <div style={{ flex: 2 }}>Item</div>
            <div style={{ flex: 1 }}>Valor Unitário</div>
            <div style={{ flex: 1 }}>Quantidade</div>
            <div style={{ flex: 1 }}>Valor Total</div>
          </div>
          {items.map(item => (
            <div key={item.id} className="cart-item-card" style={{
            display: 'flex',
            alignItems: 'center',
            background: '#fff',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            marginBottom: '12px',
            padding: '12px'
          }}>
          <div style={{ flex: 2, display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={item.image} alt={item.title} style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: 8 }} />
            <span>{item.title}</span>
          </div>
          <div style={{ flex: 1 }}>R$ {item.price.toFixed(2)}</div>
          <div style={{ flex: 1 }}>
            <button onClick={() => handleDecrease(item.id)}>-</button>
            <span style={{ margin: '0 8px' }}>{item.quantity}</span>
            <button onClick={() => handleIncrease(item.id)}>+</button>
          </div>
          <div style={{ flex: 1, fontWeight: 'bold' }}>
            R$ {(item.price * item.quantity).toFixed(2)}
          </div>
        </div>
            // <div key={item.id} className="cart-item" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', background: '#fff', borderRadius: '8px', padding: '12px' }}>
            //   <img src={item.image} alt={item.title} className="cart-img" style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px' }} />
            //   <div>
            //     <h4>{item.title}</h4>
            //     <p>R$ {item.price}</p>
            //     <div>
            //       <button onClick={() => handleDecrease(item.id)}>-</button>
            //       <span>{item.quantity}</span>
            //       <button onClick={() => handleIncrease(item.id)}>+</button>
            //     </div>
            //   </div>
            //   {/* Pop-up de confirmação */}
            //   {confirmId === item.id && (
            //     <div style={{
            //       position: 'absolute',
            //       background: '#fff',
            //       border: '1px solid #ccc',
            //       borderRadius: '8px',
            //       padding: '16px',
            //       boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            //       zIndex: 10
            //     }}>
            //       <p>Deseja remover este item do carrinho?</p>
            //       <button onClick={() => confirmRemove(item.id)}>Sim</button>
            //       <button onClick={() => setConfirmId(null)}>Não</button>
            //     </div>
            //   )}
            // </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;