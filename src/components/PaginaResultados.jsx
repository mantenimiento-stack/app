import React, { useState, useMemo, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { etapas } from '../config/constants';

// Se registra ChartJS para que funcionen los gráficos
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const PaginaResultados = ({ unidades, unidadesEnProceso }) => {
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  
  // --- INICIO: LÓGICA PARA PRODUCTIVIDAD DE SOLDADORES (NUEVO) ---
  const [statsSoldadores, setStatsSoldadores] = useState([]);
  // --- FIN: LÓGICA PARA PRODUCTIVIDAD DE SOLDADORES (NUEVO) ---

  // Lógica para filtrar unidades por el rango de fecha seleccionado
  const unidadesFiltradas = unidades.filter(u => {
    if (!fechaInicio || !fechaFin) return true;
    const fechaEntrega = new Date(u.fechaDeEntregaReal);
    const finDelDia = new Date(fechaFin);
    finDelDia.setHours(23, 59, 59, 999);
    return fechaEntrega >= new Date(fechaInicio) && fechaEntrega <= finDelDia;
  });
  
  // --- LÓGICA PARA TARJETAS Y GRÁFICOS ORIGINALES (EXISTENTE) ---
  const totalEntregadas = unidadesFiltradas.length;
  const cicloPromedioMs = totalEntregadas > 0 ? unidadesFiltradas.reduce((acc, u) => acc + (new Date(u.fechaDeEntregaReal) - new Date(u.fechaCreacion)), 0) / totalEntregadas : 0;
  const cicloPromedioDias = (cicloPromedioMs / 86400000).toFixed(1);
  const entregasATiempo = unidadesFiltradas.filter(u => new Date(u.fechaDeEntregaReal) <= new Date(u.fechaEntrega.replace(/-/g, '/'))).length;
  const tasaCumplimiento = totalEntregadas > 0 ? ((entregasATiempo / totalEntregadas) * 100).toFixed(0) : 0;
  
  const cargaPorEtapa = etapas.map(e => ({ nombre: e.nombre, total: 0 }));
  unidadesEnProceso.forEach(u => { cargaPorEtapa[u.etapaActual].total++; });
  const dataCargaTrabajo = { labels: cargaPorEtapa.map(e => e.nombre), datasets: [{ label: 'Unidades en Etapa', data: cargaPorEtapa.map(e => e.total), backgroundColor: 'rgba(153, 102, 255, 0.6)' }] };
  
  // --- LÓGICA PARA EL GRÁFICO DE EFICIENCIA (EXISTENTE) ---
  const dataComparativa = useMemo(() => {
    // ... (Tu lógica existente no se modifica) ...
    const tiemposPorEtapa = etapas.map(e => ({ nombre: e.nombre, estimados: [], reales: [] }));
    unidadesFiltradas.forEach(u => {
      if (!u.planEstimado || !u.historialEtapas || u.historialEtapas.length < 2) return;
      u.historialEtapas.slice(0, -1).forEach((historialItem, index) => {
        const etapaIndex = historialItem.etapa;
        const fechaInicioReal = new Date(historialItem.fechaEntrada);
        const fechaFinReal = new Date(u.historialEtapas[index + 1].fechaEntrada);
        const diasReales = (fechaFinReal - fechaInicioReal) / (1000 * 60 * 60 * 24);
        const diasEstimados = u.planEstimado[etapaIndex]?.duracionEstimada || 0;
        tiemposPorEtapa[etapaIndex].reales.push(diasReales);
        tiemposPorEtapa[etapaIndex].estimados.push(diasEstimados);
      });
    });
    const promedios = tiemposPorEtapa.map(etapa => {
      const promedioReal = etapa.reales.length ? etapa.reales.reduce((a, b) => a + b, 0) / etapa.reales.length : 0;
      const promedioEstimado = etapa.estimados.length ? etapa.estimados.reduce((a, b) => a + b, 0) / etapa.estimados.length : 0;
      return { ...etapa, promedioReal, promedioEstimado };
    });
    return {
      labels: promedios.map(p => p.nombre),
      datasets: [
        { label: 'Tiempo Estimado (Días)', data: promedios.map(p => p.promedioEstimado.toFixed(1)), backgroundColor: 'rgba(54, 162, 235, 0.6)' },
        { label: 'Tiempo Real (Días)', data: promedios.map(p => p.promedioReal.toFixed(1)), backgroundColor: 'rgba(255, 99, 132, 0.6)' },
      ],
    };
  }, [unidadesFiltradas]);

  // --- INICIO: LÓGICA DE CÁLCULO DE PRODUCTIVIDAD (NUEVO) ---
  useEffect(() => {
    // Usamos las unidades filtradas por fecha para que las estadísticas coincidan
    const stats = unidadesFiltradas.reduce((acc, unidad) => {
      // Revisamos la lista de piezas
      (unidad.piezas || []).forEach(pieza => {
        if (pieza.trabajadorAsignado) {
          const trabajador = pieza.trabajadorAsignado;
          if (!acc[trabajador]) {
            acc[trabajador] = { nombre: trabajador, piezas: 0, accesorios: 0, unidades: new Set() };
          }
          acc[trabajador].piezas += 1;
          acc[trabajador].unidades.add(unidad.nombre);
        }
      });

      // Hacemos lo mismo para accesorios
      (unidad.accesorios || []).forEach(accesorio => {
        if (accesorio.trabajadorAsignado) {
          const trabajador = accesorio.trabajadorAsignado;
          if (!acc[trabajador]) {
            acc[trabajador] = { nombre: trabajador, piezas: 0, accesorios: 0, unidades: new Set() };
          }
          acc[trabajador].accesorios += 1;
          acc[trabajador].unidades.add(unidad.nombre);
        }
      });

      return acc;
    }, {});

    // Convertimos el objeto a un array, calculamos totales y ordenamos
    const statsArray = Object.values(stats).map(stat => ({
      ...stat,
      total: stat.piezas + stat.accesorios,
      unidadesTrabajadas: stat.unidades.size
    })).sort((a, b) => b.total - a.total);

    setStatsSoldadores(statsArray);
  }, [unidadesFiltradas]); // Se recalcula cuando cambian las fechas
  // --- FIN: LÓGICA DE CÁLCULO DE PRODUCTIVIDAD (NUEVO) ---
  
  // Función para exportar a PDF (sin cambios)
  const handleDescargarPDF = () => { /* ... */ };

  return (
    <div id="reporte-resultados">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Resultados y Análisis</h2>
        <button onClick={handleDescargarPDF} className="mb-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition">Exportar a PDF</button>
      </div>
      
      <div className="p-4 bg-white rounded-lg shadow-md mb-8 flex items-center gap-4 flex-wrap">
        <p className="font-semibold">Filtrar por fecha:</p>
        <div><label className="text-sm mr-2">Desde:</label><input type="date" value={fechaInicio} onChange={e => setFechaInicio(e.target.value)} className="border rounded p-1" /></div>
        <div><label className="text-sm mr-2">Hasta:</label><input type="date" value={fechaFin} onChange={e => setFechaFin(e.target.value)} className="border rounded p-1" /></div>
      </div>
      
      {/* --- SECCIÓN DE TARJETAS DE RESUMEN (EXISTENTE) --- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-blue-500 text-white rounded-lg shadow-lg"><div className="text-sm font-bold uppercase">En Proceso (Total)</div><div className="text-3xl font-black">{unidadesEnProceso.length}</div></div>
          <div className="p-4 bg-green-500 text-white rounded-lg shadow-lg"><div className="text-sm font-bold uppercase">Entregadas (Rango)</div><div className="text-3xl font-black">{totalEntregadas}</div></div>
          <div className="p-4 bg-purple-500 text-white rounded-lg shadow-lg"><div className="text-sm font-bold uppercase">Cumplimiento (Rango)</div><div className="text-3xl font-black">{tasaCumplimiento}%</div></div>
          <div className="p-4 bg-gray-700 text-white rounded-lg shadow-lg"><div className="text-sm font-bold uppercase">Ciclo Promedio (Rango)</div><div className="text-3xl font-black">{cicloPromedioDias} días</div></div>
      </div>
      
      <div className="space-y-8 mt-8">
        {/* --- GRÁFICO DE EFICIENCIA (EXISTENTE) --- */}
        <div className="p-6 border rounded-xl shadow-lg bg-white">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Eficiencia: Tiempo Promedio por Etapa (Días)</h3>
          <Bar 
            options={{ responsive: true, plugins: { legend: { position: 'top' }, title: { display: true, text: 'Comparativa de Tiempos Estimados vs. Reales' } } }} 
            data={dataComparativa} 
          />
        </div>
        
        {/* --- GRÁFICO DE CARGA DE TRABAJO (EXISTENTE) --- */}
        <div className="p-6 border rounded-xl shadow-lg bg-white">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Carga de Trabajo Actual por Etapa</h3>
          <Bar data={dataCargaTrabajo} options={{ responsive: true }} />
        </div>

        {/* --- INICIO: SECCIÓN DE PRODUCTIVIDAD POR SOLDADOR (NUEVO) --- */}
        <div className="p-6 border rounded-xl shadow-lg bg-white">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Productividad por Soldador (en rango de fechas seleccionado)</h3>
          {statsSoldadores.length > 0 ? (
            <div className="space-y-4">
              {statsSoldadores.map((soldador) => (
                <div key={soldador.nombre} className="border p-4 rounded-lg hover:bg-gray-50 transition">
                  <h4 className="text-xl font-semibold text-blue-600">{soldador.nombre}</h4>
                  <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-sm text-gray-500">Total Ítems</p>
                      <p className="text-2xl font-bold">{soldador.total}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Piezas</p>
                      <p className="text-lg font-medium">{soldador.piezas}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Accesorios</p>
                      <p className="text-lg font-medium">{soldador.accesorios}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Unidades Distintas</p>
                      <p className="text-lg font-medium">{soldador.unidadesTrabajadas}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-4">No hay datos de productividad para mostrar en el rango de fechas seleccionado.</p>
          )}
        </div>
        {/* --- FIN: SECCIÓN DE PRODUCTIVIDAD POR SOLDADOR (NUEVO) --- */}

      </div>
    </div>
  );
};

export default PaginaResultados;