// src/components/UnitSummaryCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import ProgresoBarra from './ProgresoBarra';
import CriticidadBarra from './CriticidadBarra';

const UnitSummaryCard = ({ unidad, onDuplicate, onEliminar }) => {
  const handleDuplicateClick = (e) => { e.preventDefault(); e.stopPropagation(); onDuplicate(unidad); };
  const handleEliminarClick = (e) => { e.preventDefault(); e.stopPropagation(); onEliminar(unidad.id); };

  return (
    <Link to={`/unidad/${unidad.id}`} className="block p-4 bg-white rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer border flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-md font-bold text-gray-800 pr-2">{unidad.nombre}</h3>
          <div className="flex gap-2 items-center">
            <button onClick={handleDuplicateClick} className="p-1 text-gray-400 hover:text-blue-500 rounded-full" title="Duplicar">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" /><path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h6a2 2 0 00-2-2H5z" /></svg>
            </button>
            <button onClick={handleEliminarClick} className="p-1 text-gray-400 hover:text-red-500 rounded-full" title="Eliminar">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
            </button>
          </div>
        </div>
        <ProgresoBarra etapaActual={unidad.etapaActual} />
        <CriticidadBarra fechaEntrega={unidad.fechaEntrega} />
      </div>
      <div className="text-xs text-gray-500 mt-3 pt-2 border-t">
        <p>F. Entrega: <strong>{new Date(unidad.fechaEntrega.replace(/-/g, '/')).toLocaleDateString()}</strong></p>
      </div>
    </Link>
  );
};

export default UnitSummaryCard;