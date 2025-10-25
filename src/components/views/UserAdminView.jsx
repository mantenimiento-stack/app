// src/components/views/UserAdminView.jsx

import React, { useState } from 'react';

const UserAdminView = ({ usuarios, onCrearUsuario, onDeleteUser }) => {
  const [nombreNuevo, setNombreNuevo] = useState('');
  const [rolNuevo, setRolNuevo] = useState('ingenieria');
  const [passNuevo, setPassNuevo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCrearSubmit = async (e) => {
    e.preventDefault();
    
    if (!nombreNuevo.trim() || !passNuevo.trim()) {
      alert('Por favor, completa todos los campos.');
      return;
    }
    if (passNuevo.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    
    setIsSubmitting(true);

    try {
      await onCrearUsuario(nombreNuevo, rolNuevo, passNuevo);
      alert('¡Usuario creado con éxito!');
      setNombreNuevo('');
      setRolNuevo('ingenieria');
      setPassNuevo('');
    } catch (error) {
      console.error("Error al crear usuario:", error);
      if (error.code === 'auth/email-already-in-use') {
        alert('Error: El nombre de usuario ya existe.');
      } else {
        alert('Ocurrió un error al crear el usuario.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Administración de Usuarios</h2>
      
      <form onSubmit={handleCrearSubmit} className="mb-8 p-6 border rounded-lg bg-gray-50">
        <h3 className="text-xl font-semibold mb-4">Crear Nuevo Usuario</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={nombreNuevo}
            onChange={(e) => setNombreNuevo(e.target.value)}
            placeholder="Nombre de Usuario"
            className="p-2 border rounded-md"
            disabled={isSubmitting}
          />
          <select
            value={rolNuevo}
            onChange={(e) => setRolNuevo(e.target.value)}
            className="p-2 border rounded-md bg-white"
            disabled={isSubmitting}
          >
            {/* --- ROLES AÑADIDOS --- */}
            <option value="ingenieria">Ingeniería</option>
            <option value="habilitado">Habilitado</option>
            <option value="corte">Corte</option>
            <option value="cnc">CNC</option>
            <option value="ensamble y soldadura">Ensamble y Soldadura</option>
            <option value="pintura">Pintura</option>
            <option value="embarque">Embarque</option>
            <option value="calidad">Calidad</option>
            {/* ----------------------- */}
          </select>
          <input
            type="password"
            value={passNuevo}
            onChange={(e) => setPassNuevo(e.target.value)}
            placeholder="Contraseña (mín. 6 caracteres)"
            className="p-2 border rounded-md"
            disabled={isSubmitting}
          />
        </div>
        <button 
          type="submit" 
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creando...' : 'Crear'}
        </button>
      </form>

      <div>
        <h3 className="text-xl font-semibold mb-4">Usuarios Existentes</h3>
        <div className="space-y-3">
          {(usuarios || []).map(user => (
            <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md border">
              <div>
                <p className="font-semibold text-lg">{user.nombre}</p>
                <p className="text-sm text-gray-500 capitalize">{user.rol}</p>
              </div>
              <button onClick={() => onDeleteUser(user.id)} className="bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600 text-sm">
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserAdminView;