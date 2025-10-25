import React from 'react';
import cotamLogo from '../assets/00-1-5.LOGO COTAM.png';

const Header = ({ usuario, onLogout }) => {
  return (
    <header className="bg-gray-800 text-white p-4 shadow-xl mb-6">
      <div className="px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={cotamLogo} alt="Logo de COTAM" className="h-12 bg-white p-1 rounded-md" />
          <h1 className="text-2xl font-bold">COTAM - Seguimiento</h1>
        </div>
        <div className="flex items-center space-x-4">
          <p className="text-sm">Bienvenido, <strong>{usuario?.nombre}</strong> ({usuario?.rol})</p>
          <button onClick={onLogout} className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-sm flex items-center space-x-1 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-2 0V4H5v14h10v-1a1 1 0 112 0v2a1 1 0 01-1 1H4a1 1 0 01-1-1V3zm9 7a1 1 0 000 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>
            <span>Salir</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;