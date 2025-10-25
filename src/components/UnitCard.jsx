// src/components/UnitCard.jsx
import React, { useState } from 'react';
import IndicadorDeEstado from './IndicadorDeEstado';
import ProgresoBarra from './ProgresoBarra';
import CriticidadBarra from './CriticidadBarra';
import DuracionEtapas from './DuracionEtapas';
import AddNoteBox from './AddNoteBox';
import FileUpload from './FileUpload';

const ItemAsignacion = ({ item, itemType, unidadId, soldadores, onAssignWork }) => {
    const [trabajadorSeleccionado, setTrabajadorSeleccionado] = useState('');
    const handleAsignarClick = () => {
        if (!trabajadorSeleccionado) {
            alert('Por favor, selecciona un soldador de la lista.');
            return;
        }
        onAssignWork(unidadId, itemType, item.id, trabajadorSeleccionado);
    };
    return (
        <div className="flex items-center justify-between py-2">
            <span className="font-medium text-gray-800">{item.nombre || item.id}</span>
            {item.trabajadorAsignado ? (
                <div className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                    HECHO POR: {item.trabajadorAsignado}
                </div>
            ) : (
                <div className="flex items-center gap-2">
                    <select value={trabajadorSeleccionado} onChange={(e) => setTrabajadorSeleccionado(e.target.value)} className="p-2 border rounded-md bg-white w-48 text-sm">
                        <option value="">Seleccionar soldador...</option>
                        {(soldadores || []).map(s => (<option key={s.id} value={s.nombre}>{s.nombre}</option>))}
                    </select>
                    <button onClick={handleAsignarClick} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 text-sm font-bold">Asignar</button>
                </div>
            )}
        </div>
    );
};

const UnitCard = ({ unidad, usuario, soldadores, onOpenEdit, onEliminar, onAddNota, onFileUpload, onAssignWork }) => {
    if (!unidad) return null;
    const notasArray = Array.isArray(unidad.notas) ? unidad.notas : [];
    const archivosArray = Array.isArray(unidad.archivos) ? unidad.archivos : [];
    return (
        <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200 flex flex-col space-y-4">
            <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-gray-900 pr-2">{unidad.nombre}</h3>
                <div className="flex gap-2">
                    <button onClick={() => onOpenEdit(unidad)} className="p-1 text-gray-400 hover:text-blue-500 rounded-full" title="Editar">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                    </button>
                    <button onClick={() => onEliminar(unidad.id)} className="p-1 text-gray-400 hover:text-red-500 rounded-full" title="Eliminar">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                    </button>
                </div>
            </div>
            <div>
                <IndicadorDeEstado etapaActual={unidad.etapaActual} liberado={unidad.liberado} />
                <ProgresoBarra etapaActual={unidad.etapaActual} />
                <CriticidadBarra fechaEntrega={unidad.fechaEntrega} />
            </div>
            <div className="border-t pt-4 space-y-3 text-sm">
                <span>F. Creación: <strong>{new Date(unidad.fechaCreacion).toLocaleDateString()}</strong></span>
                <span className="pl-4">F. Entrega: <strong>{new Date(unidad.fechaEntrega.replace(/-/g, '/')).toLocaleDateString()}</strong></span>
                <DuracionEtapas historial={unidad.historialEtapas} />
            </div>
            <div className="border-t pt-4 space-y-4">
                <div>
                    <h4 className="font-bold text-gray-800 text-sm mb-2">Piezas:</h4>
                    <div className="divide-y divide-gray-200">
                        {(unidad.piezas || []).map(pieza => (
                            <ItemAsignacion key={pieza.id} item={pieza} itemType="piezas" unidadId={unidad.id} soldadores={soldadores} onAssignWork={onAssignWork} />
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-gray-800 text-sm mb-2">Accesorios:</h4>
                    <div className="divide-y divide-gray-200">
                        {(unidad.accesorios || []).map(accesorio => (
                            <ItemAsignacion key={accesorio.id} item={accesorio} itemType="accesorios" unidadId={unidad.id} soldadores={soldadores} onAssignWork={onAssignWork} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="border-t pt-4">
                <h4 className="font-semibold mb-2 text-gray-800 text-sm">Notas:</h4>
                <div className="max-h-24 overflow-y-auto border p-2 rounded-md bg-gray-50 text-sm">
                    {notasArray.length > 0 ? <ul className="list-disc ml-4 space-y-1">{notasArray.map((n, i) => <li key={i}>{n.texto}</li>)}</ul> : <p className="text-gray-400">No hay notas.</p>}
                </div>
                <AddNoteBox onAdd={(texto) => onAddNota(unidad.id, texto, usuario.nombre)} />
            </div>
            <div className="border-t pt-4">
                <h4 className="font-semibold text-sm text-gray-800 mb-2">Archivos:</h4>
                <div className="max-h-20 overflow-y-auto">
                    {archivosArray.length > 0 ? <ul className="space-y-1">{archivosArray.map((file, i) => <li key={i}><a href={file.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">{file.nombre}</a></li>)}</ul> : <p className="text-xs text-gray-400">No hay archivos.</p>}
                </div>
                <FileUpload onFileUpload={(file) => onFileUpload(file, unidad.id)} />
            </div>
        </div>
    );
};

export default UnitCard;