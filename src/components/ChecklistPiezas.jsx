import React, { useState } from 'react';
import { etapas } from '../constants';

const ChecklistPiezas = ({ unidad, rolUsuario, onRegistrar, onAvanzar, onLiberar, onToggleSubEtapa }) => {
    const [trabajadores, setTrabajadores] = useState({});
    if (!unidad.piezas) { return <div className="mt-4 text-sm text-gray-400">Cargando checklist...</div>; }
    
    const etapaObj = etapas[unidad.etapaActual];
    const todasCompletas = etapaObj.nombre === 'Habilitado' ? (unidad.subEtapas?.cnc && unidad.subEtapas?.corte) : Object.values(unidad.piezas).every(p => p.completado);
    const esMiTurno = etapaObj.rol === rolUsuario || (Array.isArray(etapaObj.rol) && etapaObj.rol.includes(rolUsuario));
    const esUltimaEtapa = unidad.etapaActual === etapas.length - 1;

    const handleInputChange = (pieza, nombre) => setTrabajadores(prev => ({ ...prev, [pieza]: nombre }));
    const handleRegistrar = (pieza) => onRegistrar(unidad.id, pieza, trabajadores[pieza]);

    if (etapaObj.nombre === "Habilitado") {
        return (
            <div className="my-4 p-3 bg-gray-50 rounded-lg">
                <h4 className="font-bold text-sm mb-2">Sub-procesos de Habilitado:</h4>
                <div className="space-y-2">
                    <label className="flex items-center cursor-pointer"><input type="checkbox" className="h-4 w-4 rounded" checked={unidad.subEtapas?.cnc} disabled={rolUsuario !== 'cnc'} onChange={() => onToggleSubEtapa(unidad.id, 'cnc')}/><span className={`ml-2 text-sm ${unidad.subEtapas?.cnc ? 'line-through text-gray-500' : ''}`}>CNC</span></label>
                    <label className="flex items-center cursor-pointer"><input type="checkbox" className="h-4 w-4 rounded" checked={unidad.subEtapas?.corte} disabled={rolUsuario !== 'corte'} onChange={() => onToggleSubEtapa(unidad.id, 'corte')}/><span className={`ml-2 text-sm ${unidad.subEtapas?.corte ? 'line-through text-gray-500' : ''}`}>Corte</span></label>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-4 border-t pt-4">
            <h4 className="font-bold text-sm mb-2">Checklist de Componentes:</h4>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                {Object.entries(unidad.piezas).map(([nombrePieza, datos]) => (
                    <div key={nombrePieza} className="p-2 bg-gray-50 rounded-md">
                        {datos.completado ? (
                            <div className="text-sm"><p className="flex items-center"><span className="text-green-600 font-bold">✓</span><span className="ml-2 line-through text-gray-500">{nombrePieza}</span></p><p className="text-xs text-right text-gray-500 pl-4">por: <strong>{datos.trabajador}</strong> (Reg: {datos.registradoPor})</p></div>
                        ) : (
                            <div className="space-y-1"><label className="text-sm font-medium text-gray-700">{nombrePieza}</label><div className="flex items-center gap-2"><input type="text" placeholder="Nombre trabajador" className="border p-1 text-sm flex-grow rounded" value={trabajadores[nombrePieza] || ''} onChange={(e) => handleInputChange(nombrePieza, e.target.value)} disabled={!esMiTurno} /><button onClick={() => handleRegistrar(nombrePieza)} disabled={!esMiTurno} className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 disabled:bg-gray-300">OK</button></div></div>
                        )}
                    </div>
                ))}
            </div>
            {esMiTurno && (
                <div className="mt-4">
                    <button onClick={() => esUltimaEtapa ? onLiberar(unidad.id) : onAvanzar(unidad.id)} disabled={!todasCompletas} className="w-full px-4 py-2 text-white rounded-lg text-sm transition flex items-center justify-center font-bold bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {esUltimaEtapa ? 'Liberar para Confirmación' : 'Validar y Avanzar Etapa'}
                    </button>
                </div>
            )}
        </div>
    );
};
export default ChecklistPiezas;