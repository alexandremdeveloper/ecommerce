import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../../store/cartSlice';
import { createOrder } from '../../api/orders';

const Checkout = () => {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const orderData = {
      items,
      // Adicione outros dados do formulário aqui
    };
    await createOrder(orderData);
    dispatch(clearCart());
    alert('Pedido realizado com sucesso!');
  };

  return (
    <div>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input type="text" name="name" />
        </div>
        <div>
          <label>Endereço:</label>
          <input type="text" name="address" />
        </div>
        <button type="submit">Finalizar Compra</button>
      </form>
    </div>
  );
};

export default Checkout;