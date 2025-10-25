// src/components/views/ProgramaView.jsx

import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import * as api from '../../api/firebaseService';
import UnitSummaryCard from '../UnitSummaryCard'; // La tarjeta minimalista que ya tenemos

const ProgramaView = ({ unidades, onDuplicate, onEliminar }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // --- LÓGICA PARA MOSTRAR UN MES COMPLETO ---
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Lunes de la primera semana
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });       // Domingo de la última semana
  const days = eachDayOfInterval({ start: startDate, end: endDate });
  // --- FIN DE LA LÓGICA ---

  const [selectedUnit, setSelectedUnit] = useState('');

  // Función para asignar una unidad a un día
  const handleAssignUnit = async (day) => {
    if (!selectedUnit) {
      alert('Por favor, selecciona una unidad de la lista de pendientes primero.');
      return;
    }
    const fechaEmbarque = format(day, 'yyyy-MM-dd');
    try {
      await api.updateUnit(selectedUnit, { fechaEmbarque });
      setSelectedUnit('');
    } catch (error) {
      console.error("Error al programar la unidad:", error);
      alert("No se pudo programar la unidad.");
    }
  };
  
  // Función para quitar una unidad del programa
  const handleRemoveUnitFromSchedule = async (unidadId) => {
    if (window.confirm("¿Quitar esta unidad del programa de embarques?")) {
      try {
        await api.updateUnit(unidadId, { fechaEmbarque: null });
      } catch (error) {
        console.error("Error al quitar la unidad:", error);
        alert("No se pudo quitar la unidad del programa.");
      }
    }
  };

  const unidadesSinPrograma = unidades.filter(u => !u.fechaEmbarque);
  const unidadesProgramadas = unidades.filter(u => u.fechaEmbarque);

  return (
    <div className="space-y-6">
      {/* SECCIÓN DE UNIDADES SIN PROGRAMAR */}
      <div className="p-4 bg-white rounded-lg shadow">
        <h3 className="font-bold text-lg mb-2">1. Selecciona una Unidad para Programar:</h3>
        <select
          value={selectedUnit}
          onChange={(e) => setSelectedUnit(e.target.value)}
          className="w-full p-2 border rounded-md bg-white"
        >
          <option value="">-- Unidades Pendientes --</option>
          {unidadesSinPrograma.map(unidad => (
            <option key={unidad.id} value={unidad.id}>{unidad.nombre}</option>
          ))}
        </select>
        <p className="text-sm text-gray-500 mt-2">
            Después de seleccionar una unidad, haz clic en el botón `(+)` del día que quieras asignarle.
        </p>
      </div>

      {/* SECCIÓN DEL CALENDARIO MENSUAL */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="px-4 py-2 bg-gray-200 rounded">{'<'} Mes Anterior</button>
          <h2 className="text-2xl font-bold capitalize">
            {format(currentDate, 'MMMM yyyy', { locale: es })}
          </h2>
          <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="px-4 py-2 bg-gray-200 rounded">Mes Siguiente {'>'}</button>
        </div>

        <div className="overflow-x-auto">
          <div className="grid grid-cols-7 gap-1" style={{minWidth: '1400px'}}>
            {/* Encabezados de los días */}
            {days.slice(0, 7).map(day => (
              <div key={day.toString()} className="text-center font-bold p-2 border-b-2 capitalize">
                {format(day, 'eeee', { locale: es })}
              </div>
            ))}

            {/* Contenido del calendario */}
            {days.map(day => {
              const unidadesDelDia = unidadesProgramadas.filter(u => u.fechaEmbarque === format(day, 'yyyy-MM-dd'));
              return (
                <div key={day.toString()} className="border p-2 min-h-[250px] bg-gray-50 rounded-md space-y-2">
                  <p className="font-semibold text-center text-gray-600">{format(day, 'dd')}</p>
                  
                  {/* --- CAMBIO CLAVE: RENDERIZAMOS LA TARJETA COMPLETA --- */}
                  {unidadesDelDia.map(unidad => (
                     <UnitSummaryCard
                        key={unidad.id}
                        unidad={unidad}
                        onDuplicate={onDuplicate}
                        onEliminar={handleRemoveUnitFromSchedule} // Usamos la función de quitar del programa
                     />
                  ))}
                  {/* --- FIN DEL CAMBIO --- */}

                  <button 
                    onClick={() => handleAssignUnit(day)}
                    className="w-full mt-2 py-1 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-lg font-bold"
                    title="Asignar la unidad seleccionada a este día"
                  >
                    +
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramaView;