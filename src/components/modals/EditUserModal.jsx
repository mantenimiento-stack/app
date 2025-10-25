// src/components/modals/EditUserModal.jsx
import React, { useState, useEffect } from 'react';
import { ROLES } from '../../config/constants';

const EditUserModal = ({ isOpen, onClose, user, onUpdate }) => {
  const [rol, setRol] = useState('');
  const [contraseña, setContraseña] = useState('');

  useEffect(() => {
    if (user) {
      setRol(user.rol);
      setContraseña(''); // La contraseña siempre empieza vacía por seguridad
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleUpdate = () => {
    const updates = { rol };
    if (contraseña) { // Solo actualizamos la contraseña si se escribió una nueva
      updates.contraseña = contraseña;
    }
    onUpdate(user.id, updates);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Editar Usuario: {user.nombre}</h2>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Rol</label>
          <select 
            value={rol} 
            onChange={e => setRol(e.target.value)} 
            className="shadow border rounded w-full py-2 px-3"
          >
            {ROLES.map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Nueva Contraseña (opcional)</label>
          <input 
            type="password"
            value={contraseña}
            onChange={e => setContraseña(e.target.value)}
            placeholder="Dejar en blanco para no cambiar" 
            className="shadow border rounded w-full py-2 px-3"
          />
        </div>

        <div className="flex items-center justify-end gap-4">
          <button onClick={onClose} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
            Cancelar
          </button>
          <button onClick={handleUpdate} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditUserModal;