import React from 'react';

const CriticidadBarra = ({ fechaEntrega }) => {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const entrega = new Date(fechaEntrega.replace(/-/g, '/'));
    const diffTiempo = entrega.getTime() - hoy.getTime();
    const diffDias = Math.ceil(diffTiempo / 86400000);
    let colorClass = "", textoDias = "";

    if (diffDias > 7) { colorClass = "bg-green-500"; textoDias = `${diffDias} días restantes`; }
    else if (diffDias > 0) { colorClass = "bg-yellow-500"; textoDias = `${diffDias} días restantes`; }
    else if (diffDias === 0) { colorClass = "bg-red-600"; textoDias = "Entrega hoy"; }
    else { colorClass = "bg-red-600"; textoDias = `${Math.abs(diffDias)} días de retraso`; }

    return (
        <div className="flex items-center gap-3 mt-3 text-sm">
            <div className="w-2/5 bg-gray-200 rounded-full h-2.5">
                <div className={`${colorClass} h-2.5 rounded-full`} style={{ width: '100%' }}></div>
            </div>
            <span className={`font-medium ${colorClass.includes('yellow') ? 'text-yellow-700' : colorClass.includes('red') ? 'text-red-600' : 'text-green-600'}`}>{textoDias}</span>
        </div>
    );
};

export default CriticidadBarra;