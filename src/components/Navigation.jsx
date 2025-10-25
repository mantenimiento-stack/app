// src/components/Navigation.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation = ({ usuario, counts }) => {
  const getNavLinkClass = ({ isActive }) => 
    `px-4 py-2 rounded-md transition font-semibold flex items-center gap-2 ${isActive ? "bg-blue-600 text-white" : "hover:bg-gray-200"}`;

  return (
    <nav className="mb-6 bg-white p-2 rounded-lg shadow-md flex flex-wrap gap-2 overflow-x-auto">
      <NavLink to="/" end className={getNavLinkClass}>
        <span>En Proceso</span>
        <span className="bg-blue-200 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">{counts.proceso || 0}</span>
      </NavLink>
      <NavLink to="/pendientes" className={getNavLinkClass}>
        <span>Pendientes</span>
        <span className="bg-blue-200 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">{counts.pendientes || 0}</span>
      </NavLink>
      <NavLink to="/entregadas" className={getNavLinkClass}>Entregadas</NavLink>
      {usuario && usuario.rol === 'gerente' && (
        <>
          <NavLink to="/programa" className={getNavLinkClass}>Programa de Embarques</NavLink>
          <NavLink to="/crear" className={getNavLinkClass}>+ Crear Unidad</NavLink>
          <NavLink to="/resultados" className={getNavLinkClass}>Resultados</NavLink>
          <NavLink to="/usuarios" className={getNavLinkClass}>Usuarios</NavLink>
          <NavLink to="/soldadores" className={getNavLinkClass}>Soldadores</NavLink>
        </>
      )}
    </nav>
  );
};

export default Navigation;