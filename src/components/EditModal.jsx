import React, { useState, useEffect } from 'react';

const EditModal = ({ isOpen, onClose, unit, onUpdate }) => {
  const [editedUnit, setEditedUnit] = useState(unit);
  const [newPiece, setNewPiece] = useState("");
  const [newAccessory, setNewAccessory] = useState("");

  useEffect(() => {
    setEditedUnit(unit); // Sincroniza el estado cuando la unidad cambia
  }, [unit]);

  if (!isOpen || !editedUnit) return null;

  const handleAddItem = (type) => {
    const value = type === 'pieza' ? newPiece : newAccessory;
    if (!value.trim()) return;

    const newItem = {
      id: Date.now() + Math.random(),
      nombre: value.trim(),
      historialTrabajo: []
    };

    if (type === 'pieza') {
      setEditedUnit(prev => ({ ...prev, piezas: [...(prev.piezas || []), newItem] }));
      setNewPiece("");
    } else {
      setEditedUnit(prev => ({ ...prev, accesorios: [...(prev.accesorios || []), newItem] }));
      setNewAccessory("");
    }
  };

  const handleRemoveItem = (type, id) => {
    if (type === 'pieza') {
      setEditedUnit(prev => ({ ...prev, piezas: prev.piezas.filter(p => p.id !== id) }));
    } else {
      setEditedUnit(prev => ({ ...prev, accesorios: prev.accesorios.filter(a => a.id !== id) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(editedUnit);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Editar Unidad</h2>
        <form onSubmit={handleSubmit}>
          {/* SECCIÓN DATOS GENERALES */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
            <input type="text" value={editedUnit.nombre} onChange={e => setEditedUnit({ ...editedUnit, nombre: e.target.value })} className="shadow border rounded w-full py-2 px-3"/>
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Fecha Entrega</label>
            <input type="date" value={editedUnit.fechaEntrega} onChange={e => setEditedUnit({ ...editedUnit, fechaEntrega: e.target.value })} className="shadow border rounded w-full py-2 px-3"/>
          </div>

          {/* --- NUEVA SECCIÓN PARA EDITAR PIEZAS --- */}
          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-2">Piezas</h3>
            <ul className="space-y-2 mb-3">
              {(editedUnit.piezas || []).map(pieza => (
                <li key={pieza.id} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                  <span>{pieza.nombre}</span>
                  <button type="button" onClick={() => handleRemoveItem('pieza', pieza.id)} className="text-red-500 hover:text-red-700 font-bold">Quitar</button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input type="text" value={newPiece} onChange={e => setNewPiece(e.target.value)} placeholder="Añadir nueva pieza" className="shadow border rounded w-full py-2 px-3"/>
              <button type="button" onClick={() => handleAddItem('pieza')} className="bg-blue-500 text-white px-4 rounded">Añadir</button>
            </div>
          </div>

          {/* --- NUEVA SECCIÓN PARA EDITAR ACCESORIOS --- */}
          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-2">Accesorios</h3>
            <ul className="space-y-2 mb-3">
              {(editedUnit.accesorios || []).map(accesorio => (
                <li key={accesorio.id} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                  <span>{accesorio.nombre}</span>
                  <button type="button" onClick={() => handleRemoveItem('accesorio', accesorio.id)} className="text-red-500 hover:text-red-700 font-bold">Quitar</button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input type="text" value={newAccessory} onChange={e => setNewAccessory(e.target.value)} placeholder="Añadir nuevo accesorio" className="shadow border rounded w-full py-2 px-3"/>
              <button type="button" onClick={() => handleAddItem('accesorio')} className="bg-blue-500 text-white px-4 rounded">Añadir</button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 mt-8">
            <button type="button" onClick={onClose} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">Cancelar</button>
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Guardar Cambios</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;