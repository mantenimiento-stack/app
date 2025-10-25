import React from 'react';
import { etapas } from '../config/constants';

const IndicadorDeEstado = ({ etapaActual, liberado }) => {
    if (liberado) {
        return <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800">Pendiente de Confirmar</span>;
    }
    const etapaObj = etapas[etapaActual];
    let texto = `Turno: ${etapaObj.rol}`;
    if (Array.isArray(etapaObj.rol)) {
        texto = "Turno: Habilitado";
    }
    let color = etapaObj.rol === 'calidad' || Array.isArray(etapaObj.rol) ? "bg-yellow-100 text-yellow-800" : "bg-blue-100 text-blue-800";
    return <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${color}`}>{texto}</span>;
};

export default IndicadorDeEstado;