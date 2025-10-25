import React from 'react';
import { etapas, STAGE_COLORS } from '../config/constants';

const ProgresoBarra = ({ etapaActual }) => {
    const porcentaje = Math.round(((etapaActual + 1) / etapas.length) * 100);
    const colorClass = STAGE_COLORS[etapaActual];
    return (
        <div className="my-3">
            <div className="flex justify-between mb-1">
                <span className="text-xs font-medium text-gray-600">{etapas[etapaActual].nombre}</span>
                <span className="text-sm font-medium text-gray-800">{porcentaje}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                    className={`${colorClass} h-2.5 rounded-full transition-all duration-500`} 
                    style={{ width: `${porcentaje}%` }}>
                </div>
            </div>
        </div>
    );
};

export default ProgresoBarra;