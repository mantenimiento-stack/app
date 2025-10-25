import React, { useState } from 'react';

const WorkAssignment = ({ title, items, etapaActual, onAssign }) => {
  const [inputValues, setInputValues] = useState({});

  const handleInputChange = (itemId, value) => {
    setInputValues(prev => ({ ...prev, [itemId]: value }));
  };

  const handleAssignClick = (itemId) => {
    const workerName = inputValues[itemId];
    if (workerName && workerName.trim()) {
      onAssign(itemId, workerName.trim());
      handleInputChange(itemId, "");
    } else {
      alert("Por favor, escribe un nombre para asignar.");
    }
  };

  // CORRECCIÓN FINAL: Usamos Array.isArray para máxima seguridad
  const itemsArray = Array.isArray(items) ? items : [];

  if (itemsArray.length === 0) {
    return null;
  }

  return (
    <div className="border-t mt-4 pt-4">
      <h4 className="font-semibold text-sm text-gray-700 mb-2">{title}:</h4>
      <div className="space-y-3">
        {itemsArray.map(item => {
          const historialArray = Array.isArray(item.historialTrabajo) ? item.historialTrabajo : [];
          const trabajoAsignado = historialArray.find(
            trabajo => trabajo.etapa === etapaActual
          );

          return (
            <div key={item.id} className="flex items-center justify-between bg-gray-50 p-2 rounded-md">
              <span className={`text-sm ${trabajoAsignado ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                {item.nombre}
              </span>

              {trabajoAsignado ? (
                <span className="text-xs font-bold text-green-600">
                  HECHO POR: {trabajoAsignado.autor.toUpperCase()}
                </span>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Nombre del trabajador..."
                    className="text-xs border border-gray-300 rounded p-1"
                    value={inputValues[item.id] || ''}
                    onChange={(e) => handleInputChange(item.id, e.target.value)}
                  />
                  <button
                    onClick={() => handleAssignClick(item.id)}
                    className="text-xs bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-2 rounded"
                  >
                    Asignar
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkAssignment;