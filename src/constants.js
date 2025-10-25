// src/constants.js
export const ROLES = ["gerente", "ingenieria", "calidad", "cnc", "corte", "ensamble y soldadura", "final"];

export const LISTA_DE_PIEZAS = [
    "Pieza Principal 1", "Pieza Principal 2", "Pieza Secundaria 3", "Pieza Secundaria 4",
    "Accesorio A", "Accesorio B",
];

export const etapas = [
  { nombre: "Planeación estratégica", rol: 'gerente' }, { nombre: "Ingeniería", rol: 'ingenieria' },
  { nombre: "Validación de Ingeniería", rol: 'calidad' },
  { nombre: "Habilitado", rol: ['cnc', 'corte'] },
  { nombre: "Validación de Habilitado", rol: 'calidad' },
  { nombre: "Ensamble", rol: 'ensamble y soldadura' },
  { nombre: "Soldadura", rol: 'ensamble y soldadura' },
  { nombre: "Validación de Soldadura", rol: 'calidad' },
  { nombre: "Limpieza", rol: 'final' },
  { nombre: "Sandblast", rol: 'final' },
  { nombre: "Acabados", rol: 'final' },
  { nombre: "Embarque (Validación Final)", rol: 'calidad' },
];

export const STAGE_COLORS = ["bg-blue-400", "bg-teal-500", "bg-indigo-500", "bg-yellow-500", "bg-orange-500", "bg-rose-500", "bg-red-600", "bg-lime-500", "bg-purple-600", "bg-pink-500", "bg-cyan-500", "bg-green-600"];