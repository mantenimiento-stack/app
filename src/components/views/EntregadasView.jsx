import React from 'react';
import DuracionEtapas from '../DuracionEtapas';

const EntregadasView = ({ unidades }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Unidades Entregadas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {unidades.length === 0 ? (
          <p className="text-gray-500 p-4 col-span-full border rounded-lg bg-white shadow-sm">No hay unidades entregadas.</p>
        ) : (
          unidades.map((u) => (
            <div key={u.id} className="p-5 border rounded-xl shadow-md bg-gray-100 opacity-80">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-gray-600">{u.nombre}</h3>
                <span className="text-xs font-semibold px-3 py-1 bg-green-200 text-green-800 rounded-full">ENTREGADO</span>
              </div>
              <div className="grid grid-cols-1 gap-2 text-sm text-gray-600 mt-2">
                <p><strong>F. Creación:</strong> {new Date(u.fechaCreacion).toLocaleDateString()}</p>
                <p><strong>F. Entrega (Plan):</strong> {new Date(u.fechaEntrega.replace(/-/g, '/')).toLocaleDateString()}</p>
                <p><strong>F. Entrega (Real):</strong> {new Date(u.fechaDeEntregaReal).toLocaleDateString()}</p>
              </div>
              <DuracionEtapas historial={u.historialEtapas} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EntregadasView;