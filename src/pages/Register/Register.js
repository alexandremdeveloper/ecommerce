import React from 'react';

const Register = () => (
  <div>
    <h2>Registrar</h2>
    <form>
      <div>
        <label>Email:</label>
        <input type="email" name="email" />
      </div>
      <div>
        <label>Senha:</label>
        <input type="password" name="password" />
      </div>
      <button type="submit">Criar Conta</button>
    </form>
  </div>
);

export default Register;