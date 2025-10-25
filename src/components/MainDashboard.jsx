import React from 'react';
import Header from './Header';
import Navigation from './Navigation';
import ProcesoView from './views/ProcesoView';
import PendientesView from './views/PendientesView';
import EntregadasView from './views/EntregadasView';
import PaginaResultados from './PaginaResultados';
import CrearUnidadForm from './CrearUnidadForm';
import UserAdminView from './views/UserAdminView';

function MainDashboard({ 
  usuario, 
  handlers, 
  usuarios,
  vistaActual, 
  setVistaActual, 
  terminoBusqueda, 
  setTerminoBusqueda,
  unidadesEnProceso,
  unidadesActuales,
  unidadesProximas,
  unidadesPendientes,
  unidadesEntregadas,
  templateForCreation
}) {
  const { 
    handleCrearUnidad, 
    handleConfirmarEntrega, 
    handleLogout, 
    handleRegister, 
    handleDeleteUser, 
    handleUpdateUser,
    handleDuplicateUnit,
    notifications 
  } = handlers;
  
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header usuario={usuario} onLogout={handleLogout} notifications={notifications} />
      <main className="p-4">
        <Navigation
          usuario={usuario}
          vistaActual={vistaActual}
          setVistaActual={setVistaActual}
          counts={{ 
            proceso: usuario.rol === 'gerente' ? unidadesEnProceso.length : unidadesActuales.length, 
            pendientes: unidadesPendientes.length, 
            entregadas: unidadesEntregadas.length 
          }}
        />

        {vistaActual === 'proceso' && (
          <ProcesoView
            usuario={usuario}
            unidadesEnProceso={unidadesEnProceso}
            unidadesActuales={unidadesActuales}
            unidadesProximas={unidadesProximas}
            terminoBusqueda={terminoBusqueda}
            setTerminoBusqueda={setTerminoBusqueda}
            onDuplicate={handleDuplicateUnit}
          />
        )}
        
        {vistaActual === 'crear' && usuario.rol === 'gerente' && (
          <div className="max-w-4xl mx-auto">
             <CrearUnidadForm 
               onCrear={handleCrearUnidad} 
               template={templateForCreation}
             />
          </div>
        )}

        {vistaActual === 'admin_usuarios' && usuario.rol === 'gerente' && (
          <UserAdminView 
            usuarios={usuarios} 
            onCrearUsuario={handleRegister}
            onDeleteUser={handleDeleteUser}
            onUpdateUser={handleUpdateUser}
          />
        )}

        {vistaActual === 'pendientes' && (
          <PendientesView unidades={unidadesPendientes} usuario={usuario} onConfirmarEntrega={handleConfirmarEntrega} />
        )}

        {vistaActual === 'entregadas' && (
          <EntregadasView unidades={unidadesEntregadas} />
        )}
        
        {vistaActual === 'resultados' && (
          <PaginaResultados unidades={unidadesEntregadas} unidadesEnProceso={unidadesEnProceso} />
        )}
      </main>
    </div>
  );
}

export default MainDashboard;