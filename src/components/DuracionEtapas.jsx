import React from 'react';
import { etapas } from '../config/constants';

const DuracionEtapas = ({ historial }) => {
    if (!historial || historial.length <= 1) {
        return <p className="text-xs text-gray-400 mt-4">Aún no hay historial de tiempos.</p>;
    }

    const calcularDiff = (inicio, fin) => {
        const diff = new Date(fin) - new Date(inicio);
        const dias = Math.floor(diff / 86400000);
        const horas = Math.floor((diff / 3600000) % 24);
        const minutos = Math.floor((diff / 60000) % 60);

        if (dias > 0) return `${dias}d ${horas}h`;
        if (horas > 0) return `${horas}h ${minutos}m`;
        return `${minutos}m`;
    };

    return (
        <div>
            <h4 className="font-semibold mt-4 mb-2 text-gray-700 text-sm">Tiempos por Etapa:</h4>
            <div className="flex flex-wrap gap-2 text-xs">
                {historial.slice(0, -1).map((item, index) => (
                    <div key={index} className="bg-gray-100 rounded px-2 py-1">
                        <span className="font-bold">{etapas[item.etapa].nombre}:</span>
                        <span className="ml-2 text-gray-600">{calcularDiff(item.fechaEntrada, historial[index + 1].fechaEntrada)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DuracionEtapas;