// src/components/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navigation from './Navigation';

const Layout = ({ usuario, onLogout, unidadesEnProceso, unidadesPendientes, notifications }) => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header usuario={usuario} onLogout={onLogout} notifications={notifications} />
      <main className="p-4">
        <Navigation
          usuario={usuario}
          counts={{ proceso: unidadesEnProceso.length, pendientes: unidadesPendientes.length }}
        />
        <Outlet /> 
      </main>
    </div>
  );
};

export default Layout;