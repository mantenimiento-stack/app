// src/components/views/UnitDetailView.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import UnitCard from '../UnitCard';
import Header from '../Header';

const UnitDetailView = ({ usuario, onLogout, soldadores, ...cardHandlers }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [unidad, setUnidad] = useState(null);

  useEffect(() => {
    if (!id) return;
    const unsub = onSnapshot(doc(db, "unidades", id), (doc) => {
      setUnidad(doc.exists() ? { ...doc.data(), id: doc.id } : null);
    });
    return () => unsub();
  }, [id]);

  if (!unidad) return <div className="flex justify-center items-center h-screen"><p>Cargando unidad...</p></div>;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header usuario={usuario} onLogout={onLogout} />
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto mb-6">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg shadow-sm hover:bg-gray-100 border transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Regresar al Inicio
          </button>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-4xl">
            <UnitCard 
              unidad={unidad}
              usuario={usuario}
              soldadores={soldadores}
              {...cardHandlers}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default UnitDetailView;