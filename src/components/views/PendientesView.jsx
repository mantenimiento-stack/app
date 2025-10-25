import React from 'react';
import IndicadorDeEstado from '../IndicadorDeEstado';
import DuracionEtapas from '../DuracionEtapas';

const PendientesView = ({ unidades, usuario, onConfirmarEntrega }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Pendientes de Confirmar por Gerencia</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {unidades.length === 0 ? (
          <p className="text-gray-500 p-4 col-span-full border rounded-lg bg-white shadow-sm">No hay unidades pendientes.</p>
        ) : (
          unidades.map((u) => (
            <div key={u.id} className="p-5 border rounded-xl shadow-md bg-cyan-50 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-gray-700">{u.nombre}</h3>
                <IndicadorDeEstado etapaActual={u.etapaActual} liberado={u.liberado} />
              </div>
              <div className="grid grid-cols-1 gap-2 text-sm text-gray-600 mt-2">
                <p><strong>F. Creación:</strong> {new Date(u.fechaCreacion).toLocaleDateString()}</p>
                <p><strong>F. Entrega (Plan):</strong> {new Date(u.fechaEntrega.replace(/-/g, '/')).toLocaleDateString()}</p>
              </div>
              <DuracionEtapas historial={u.historialEtapas} />
              <div className="mt-auto">
                {usuario.rol === 'gerente' && (
                  <div className="border-t pt-4 mt-4">
                    <button onClick={() => onConfirmarEntrega(u.id)} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition">
                      Confirmar Entrega Final
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PendientesView;