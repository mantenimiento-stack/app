import React, { useState, useEffect } from 'react';
import { db } from '../../firebase'; // Ajusta la ruta si es necesario
import { collection, onSnapshot } from "firebase/firestore";
import * as api from '../../api/firebaseService'; // Asumimos que aquí pondremos las funciones de la API

const SoldadoresAdminView = () => {
  const [soldadores, setSoldadores] = useState([]);
  const [nombreNuevo, setNombreNuevo] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [nombreEditado, setNombreEditado] = useState('');

  // Cargar los soldadores en tiempo real desde Firestore
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "soldadores"), (snapshot) => {
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => a.nombre.localeCompare(b.nombre));
      setSoldadores(lista);
    });
    return () => unsub();
  }, []);

  const handleAgregar = async (e) => {
    e.preventDefault();
    if (nombreNuevo.trim() === '') return;
    try {
      await api.addSoldador({ nombre: nombreNuevo.trim() });
      setNombreNuevo('');
    } catch (error) {
      console.error("Error agregando soldador:", error);
      alert("Error al agregar el soldador.");
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar a este soldador?")) {
      try {
        await api.deleteSoldador(id);
      } catch (error) {
        console.error("Error eliminando soldador:", error);
        alert("Error al eliminar el soldador.");
      }
    }
  };

  const handleGuardarEdicion = async (id) => {
    if (nombreEditado.trim() === '') return;
    try {
      await api.updateSoldador(id, { nombre: nombreEditado.trim() });
      setEditandoId(null);
      setNombreEditado('');
    } catch (error) {
      console.error("Error actualizando soldador:", error);
      alert("Error al actualizar el soldador.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Administrar Soldadores</h2>
      
      {/* Formulario para agregar nuevos soldadores */}
      <form onSubmit={handleAgregar} className="flex gap-2 mb-6 pb-4 border-b">
        <input
          type="text"
          value={nombreNuevo}
          onChange={(e) => setNombreNuevo(e.target.value)}
          placeholder="Nombre del nuevo soldador"
          className="flex-grow p-2 border rounded-md"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Agregar
        </button>
      </form>

      {/* Lista de soldadores existentes */}
      <div className="space-y-3">
        {soldadores.map(s => (
          <div key={s.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
            {editandoId === s.id ? (
              <input
                type="text"
                value={nombreEditado}
                onChange={(e) => setNombreEditado(e.target.value)}
                className="flex-grow p-1 border rounded-md"
              />
            ) : (
              <span className="text-lg">{s.nombre}</span>
            )}
            
            <div className="flex gap-2">
              {editandoId === s.id ? (
                <button onClick={() => handleGuardarEdicion(s.id)} className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600">
                  Guardar
                </button>
              ) : (
                <button onClick={() => { setEditandoId(s.id); setNombreEditado(s.nombre); }} className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600">
                  Editar
                </button>
              )}
              <button onClick={() => handleEliminar(s.id)} className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600">
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SoldadoresAdminView;