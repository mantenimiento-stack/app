import React, { useState, useEffect } from 'react';
import { etapas } from '../config/constants';

const CrearUnidadForm = ({ onCrear, template }) => {
    const [nombre, setNombre] = useState("");
    const [fechaEntrega, setFechaEntrega] = useState("");
    const [tiemposPersonalizados, setTiemposPersonalizados] = useState({});
    const [mostrarTiempos, setMostrarTiempos] = useState(false);
    const [piezaActual, setPiezaActual] = useState("");
    const [listaPiezas, setListaPiezas] = useState([]);
    const [accesorioActual, setAccesorioActual] = useState("");
    const [listaAccesorios, setListaAccesorios] = useState([]);

    useEffect(() => {
        if (template) {
            setListaPiezas((template.piezas || []).map(p => p.nombre));
            setListaAccesorios((template.accesorios || []).map(a => a.nombre));
            const tiempos = {};
            (template.planEstimado || []).forEach((plan, index) => {
                tiempos[index] = plan.duracionEstimada;
            });
            setTiemposPersonalizados(tiempos);
            setMostrarTiempos(true);
        }
    }, [template]);

    const agregarPieza = () => {
        if (!piezaActual.trim()) return;
        setListaPiezas([...listaPiezas, piezaActual.trim()]);
        setPiezaActual("");
    };

    const agregarAccesorio = () => {
        if (!accesorioActual.trim()) return;
        setListaAccesorios([...listaAccesorios, accesorioActual.trim()]);
        setAccesorioActual("");
    };

    const handleTiempoChange = (index, valor) => {
        setTiemposPersonalizados({
            ...tiemposPersonalizados,
            [index]: valor,
        });
    };

    const handleCrearClick = () => {
        if (!nombre.trim() || !fechaEntrega) {
            alert("Por favor, completa el nombre y la fecha de entrega.");
            return;
        }
        onCrear(nombre, fechaEntrega, tiemposPersonalizados, listaPiezas, listaAccesorios);
        
        setNombre("");
        setFechaEntrega("");
        setTiemposPersonalizados({});
        setMostrarTiempos(false);
        setListaPiezas([]);
        setListaAccesorios([]);
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-200">
            <h2 className="font-semibold text-xl text-gray-800 mb-4">Crear Nueva Unidad</h2>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nombre de unidad</label>
                    <input className="mt-1 border p-2 block w-full rounded-md border-gray-300" placeholder="Ej: Unidad Alfa" value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Fecha de Entrega</label>
                    <input className="mt-1 border p-2 block w-full rounded-md border-gray-300" type="date" value={fechaEntrega} onChange={(e) => setFechaEntrega(e.target.value)} />
                </div>
            </div>

            <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-800 mb-2">Piezas de la Unidad</h3>
                <div className="flex gap-2">
                    <input className="border p-2 flex-grow rounded-md border-gray-300" placeholder="Nombre de la pieza" value={piezaActual} onChange={(e) => setPiezaActual(e.target.value)} />
                    <button onClick={agregarPieza} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">Agregar</button>
                </div>
                <ul className="list-disc pl-5 mt-2 text-sm text-gray-700 space-y-1">
                    {listaPiezas.map((pieza, index) => <li key={index}>{pieza}</li>)}
                </ul>
            </div>

            <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-800 mb-2">Accesorios de la Unidad</h3>
                <div className="flex gap-2">
                    <input className="border p-2 flex-grow rounded-md border-gray-300" placeholder="Nombre del accesorio" value={accesorioActual} onChange={(e) => setAccesorioActual(e.target.value)} />
                    <button onClick={agregarAccesorio} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">Agregar</button>
                </div>
                <ul className="list-disc pl-5 mt-2 text-sm text-gray-700 space-y-1">
                    {listaAccesorios.map((accesorio, index) => <li key={index}>{accesorio}</li>)}
                </ul>
            </div>
            
            <div className="mt-6 pt-6 border-t">
                <button 
                    onClick={() => setMostrarTiempos(!mostrarTiempos)} 
                    className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                >
                    {mostrarTiempos ? 'Ocultar tiempos estimados' : 'Personalizar tiempos estimados'}
                </button>

                {mostrarTiempos && (
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-3">
                        {etapas.map((etapa, index) => (
                            <div key={index}>
                                <label className="block text-xs font-medium text-gray-500">{etapa.nombre}</label>
                                <input 
                                    type="number"
                                    className="border p-2 w-full rounded-md mt-1 text-sm border-gray-300"
                                    placeholder={`Est. ${etapa.duracionEstimadaDias} días`}
                                    value={tiemposPersonalizados[index] || ''}
                                    onChange={(e) => handleTiempoChange(index, e.target.value)}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg flex items-center justify-center transition w-full mt-6 font-bold" onClick={handleCrearClick}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                Crear Unidad
            </button>
        </div>
    );
};

export default CrearUnidadForm;