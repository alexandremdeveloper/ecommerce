import React from 'react';

const Login = () => (
  <div>
    <h2>Login</h2>
    <form>
      <div>
        <label>Email:</label>
        <input type="email" name="email" />
      </div>
      <div>
        <label>Senha:</label>
        <input type="password" name="password" />
      </div>
      <button type="submit">Entrar</button>
    </form>
  </div>
);

export default Login;