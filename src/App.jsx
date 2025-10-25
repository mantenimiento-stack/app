// src/App.jsx

import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "./firebase";
import { collection, onSnapshot, query } from "firebase/firestore";
import * as api from './api/firebaseService';

// Importa todos tus componentes
import Layout from './components/Layout';
import LoginForm from "./components/LoginForm";
import ProcesoView from "./components/views/ProcesoView";
import UnitDetailView from "./components/views/UnitDetailView";
import PendientesView from "./components/views/PendientesView";
import EntregadasView from "./components/views/EntregadasView";
import PaginaResultados from "./components/PaginaResultados";
import UserAdminView from "./components/views/UserAdminView";
import CrearUnidadForm from "./components/CrearUnidadForm";
import SoldadoresAdminView from "./components/views/SoldadoresAdminView";
import EditModal from './components/EditModal';
import { useNotifications } from './hooks/useNotifications';
import ProgramaView from './components/views/ProgramaView'; 

// Componente Wrapper para poder usar useNavigate en los handlers que lo necesiten
const AppContent = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [usuarios, setUsuarios] = useState([]);
  const [unidades, setUnidades] = useState([]);
  const [soldadores, setSoldadores] = useState([]);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [templateForCreation, setTemplateForCreation] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentUnit, setCurrentUnit] = useState(null);
  const notifications = useNotifications(usuario?.rol);

  // Efecto para escuchar el estado de autenticación
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userProfile = await api.getUserProfile(user.uid);
        if (userProfile) {
          setUsuario({ uid: user.uid, ...userProfile });
        } else {
          await api.logout();
        }
      } else { 
        setUsuario(null); 
      }
      setAuthLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  // Efecto para cargar los datos de Firestore
  useEffect(() => {
    const unsubUsuarios = onSnapshot(query(collection(db, "usuarios")), (snapshot) => {
      setUsuarios(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });

    if (!usuario) {
      setUnidades([]); 
      setSoldadores([]);
      return () => unsubUsuarios();
    }

    const unsubUnidades = onSnapshot(query(collection(db, "unidades")), (snapshot) => setUnidades(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }))));
    let unsubSoldadores = () => {};
    if (usuario.rol === 'gerente') {
      unsubSoldadores = onSnapshot(query(collection(db, "soldadores")), (snapshot) => setSoldadores(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }))));
    }
    
    return () => { 
      unsubUnidades(); 
      unsubUsuarios(); 
      unsubSoldadores(); 
    };
  }, [usuario]);

  // Handlers (manejadores de eventos)
  const handleLogin = async (nombre, pass) => {
    try { await api.login(nombre, pass); } catch (error) { alert("Usuario o contraseña incorrectos."); }
  };
  const handleLogout = async () => { await api.logout(); };
  const handleDuplicateUnit = (unitToDuplicate) => {
    setTemplateForCreation(unitToDuplicate);
    navigate('/crear');
  };
  const openEditModal = (unidad) => { setCurrentUnit(unidad); setIsEditModalOpen(true); };
  const closeEditModal = () => { setIsEditModalOpen(false); setCurrentUnit(null); };
  const handleUpdateUnidad = async (updatedUnitData) => {
    if (!currentUnit) return;
    await api.updateUnit(currentUnit.id, updatedUnitData);
    closeEditModal();
  };
  const handleAssignWork = async (unidadId, itemType, itemId, workerName) => {
    const unidad = unidades.find(u => u.id === unidadId);
    if (!unidad) return;
    const updatedItems = (unidad[itemType] || []).map(item =>
      item.id === itemId ? { ...item, trabajadorAsignado: workerName } : item
    );
    try {
      await api.updateUnit(unidadId, { [itemType]: updatedItems });
    } catch (error) {
      console.error("Error al asignar trabajo:", error);
      alert("No se pudo asignar el trabajador.");
    }
  };
   
  const cardHandlers = {
    onEliminar: api.deleteUnit,
    onOpenEdit: openEditModal,
    onAddNota: (id, texto, autor) => {
      const unidad = unidades.find(u => u.id === id);
      if (unidad) api.updateUnit(id, { notas: [...(unidad.notas || []), { texto, autor, fecha: new Date().toLocaleString() }] });
    },
    onFileUpload: api.uploadFile,
    onAssignWork: handleAssignWork
  };

  if (authLoading) return <div className="flex justify-center items-center h-screen"><p>Verificando sesión...</p></div>;

  const unidadesEnProceso = unidades.filter(u => !u.liberado && !u.entregado);
  const unidadesPendientes = unidades.filter(u => u.liberado && !u.entregado);
  const unidadesEntregadas = unidades.filter(u => u.entregado);

  return (
    <>
      <EditModal isOpen={isEditModalOpen} onClose={closeEditModal} unit={currentUnit} onUpdate={handleUpdateUnidad} />
      <Routes>
        {!usuario ? (
          <Route path="*" element={<LoginForm onLogin={handleLogin} onRegister={api.registrarUsuario} usuarios={usuarios} />} />
        ) : (
          <>
            <Route 
              path="/" 
              element={<Layout 
                usuario={usuario} 
                onLogout={handleLogout} 
                unidadesEnProceso={unidadesEnProceso}
                unidadesPendientes={unidadesPendientes}
                notifications={notifications} 
              />}
            >
              <Route 
                index 
                element={<ProcesoView 
                  unidades={unidadesEnProceso} 
                  terminoBusqueda={terminoBusqueda} 
                  setTerminoBusqueda={setTerminoBusqueda} 
                  onDuplicate={handleDuplicateUnit} 
                  onEliminar={api.deleteUnit} 
                />} 
              />
              <Route path="pendientes" element={<PendientesView unidades={unidadesPendientes} />} />
              <Route path="entregadas" element={<EntregadasView unidades={unidadesEntregadas} />} />
              
              {usuario.rol === 'gerente' && (
                <>
                  <Route path="crear" element={<CrearUnidadForm onCrear={api.crearUnidad} template={templateForCreation} setTemplate={setTemplateForCreation} />} />
                  <Route path="resultados" element={<PaginaResultados unidades={unidadesEntregadas} unidadesEnProceso={unidadesEnProceso} />} />
                  <Route path="usuarios" element={<UserAdminView usuarios={usuarios} onCrearUsuario={api.registrarUsuario} onDeleteUser={api.deleteUser} />} />
                  <Route path="soldadores" element={<SoldadoresAdminView />} />
                  <Route path="programa" element={<ProgramaView unidades={unidades} onDuplicate={handleDuplicateUnit} onEliminar={api.deleteUnit} />} />
                </>
              )}
            </Route>

            <Route path="/unidad/:id" element={<UnitDetailView usuario={usuario} onLogout={handleLogout} soldadores={soldadores} {...cardHandlers} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;