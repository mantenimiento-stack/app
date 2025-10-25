// src/components/LoginForm.jsx

import React, { useState } from 'react';

const LoginForm = ({ onLogin, onRegister, usuarios }) => {
  const [nombre, setNombre] = useState('');
  const [pass, setPass] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !pass) return;
    onLogin(nombre, pass);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !pass) return;
    // Para el primer usuario, el rol siempre será 'gerente'
    onRegister(nombre, 'gerente', pass);
  };

  // Mientras se carga la lista de usuarios, muestra un estado de carga
  if (!usuarios) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Cargando...</p>
      </div>
    );
  }

  // Si la lista de usuarios está vacía, muestra el formulario de registro del primer gerente
  if (usuarios.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <form onSubmit={handleRegisterSubmit} className="p-8 bg-white rounded-lg shadow-md w-96">
          <h2 className="text-xl font-bold mb-6 text-center">Crear Primer Usuario (Gerente)</h2>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre Completo"
            className="w-full p-2 mb-4 border rounded"
            required
          />
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Contraseña"
            className="w-full p-2 mb-6 border rounded"
            required
          />
          <input 
            type="text" 
            value="Gerente" 
            className="w-full p-2 mb-6 border rounded bg-gray-100" 
            disabled 
          />
          <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
            Registrar
          </button>
        </form>
      </div>
    );
  }

  // Si ya hay usuarios, muestra el formulario de inicio de sesión
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleLoginSubmit} className="p-8 bg-white rounded-lg shadow-md w-96">
        <h2 className="text-xl font-bold mb-6 text-center">Iniciar Sesión</h2>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre de Usuario"
          className="w-full p-2 mb-4 border rounded"
          required
        />
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Contraseña"
          className="w-full p-2 mb-6 border rounded"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Entrar
        </button>
      </form>
    </div>
  );
};

export default LoginForm;