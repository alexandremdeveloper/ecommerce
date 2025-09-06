import React from 'react';

const Checkout = () => (
  <div>
    <h2>Checkout</h2>
    <form>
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

export default Checkout;