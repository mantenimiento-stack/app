// src/components/views/ProcesoView.jsx
import React from 'react';
import UnitSummaryCard from '../UnitSummaryCard';

const ProcesoView = ({ unidades, terminoBusqueda, setTerminoBusqueda, onDuplicate, onEliminar }) => {
  const unidadesFiltradas = unidades.filter(unidad => 
    (unidad.nombre || '').toLowerCase().includes((terminoBusqueda || '').toLowerCase())
  );
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Unidades en Proceso</h2>
        <input type="text" placeholder="Buscar por nombre..." value={terminoBusqueda} onChange={(e) => setTerminoBusqueda(e.target.value)} className="w-full max-w-xs p-2 border rounded-md" />
      </div>
      {unidadesFiltradas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {unidadesFiltradas.map(unidad => (
            <UnitSummaryCard key={unidad.id} unidad={unidad} onDuplicate={onDuplicate} onEliminar={onEliminar} />
          ))}
        </div>
      ) : <p className="text-center text-gray-500 mt-10">No se encontraron unidades en proceso.</p>}
    </div>
  );
};

export default ProcesoView;