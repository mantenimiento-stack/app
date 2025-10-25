// src/api/firebaseService.js

import { db, auth, storage } from '../firebase';
import { collection, doc, addDoc, updateDoc, deleteDoc, getDoc, setDoc, Timestamp } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { etapas } from '../config/constants';

// --- Funciones de Autenticación y Usuarios ---

export const login = (nombre, password) => {
  const email = `${nombre.replace(/\s+/g, '.').toLowerCase()}@cotam.app`;
  return signInWithEmailAndPassword(auth, email, password);
};

export const logout = () => {
  return signOut(auth);
};

export const registrarUsuario = async (nombre, rol, pass) => {
  const email = `${nombre.replace(/\s+/g, '.').toLowerCase()}@cotam.app`;
  const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
  const user = userCredential.user;

  await setDoc(doc(db, "usuarios", user.uid), {
    nombre: nombre,
    rol: rol,
    contraseña: pass
  });
  return userCredential;
};

export const getUserProfile = async (uid) => {
  const userDocRef = doc(db, "usuarios", uid);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists()) {
    return userDoc.data();
  }
  return null;
};

// --- FUNCIÓN FALTANTE AÑADIDA ---
export const deleteUser = (userId) => {
  if (window.confirm("¿Estás seguro de que quieres eliminar a este usuario?")) {
    // Nota: Esto solo borra el perfil de Firestore. La cuenta de Auth seguirá existiendo.
    return deleteDoc(doc(db, "usuarios", userId));
  }
};

export const updateUser = (userId, data) => {
  return updateDoc(doc(db, "usuarios", userId), data);
};

// --- Funciones de Unidades ---

export const crearUnidad = (nombre, fechaEntrega, tiempos, listaPiezas, listaAccesorios) => {
  const planEstimado = etapas.map((etapa, index) => ({
    etapa: etapa.nombre,
    duracionEstimada: tiempos[index] || 0,
  }));

  return addDoc(collection(db, "unidades"), {
    nombre,
    fechaEntrega,
    planEstimado,
    piezas: listaPiezas.map((p, i) => ({ id: i + 1, nombre: p, trabajadorAsignado: null })),
    accesorios: listaAccesorios.map((a, i) => ({ id: i + 1, nombre: a, trabajadorAsignado: null })),
    etapaActual: 0,
    fechaCreacion: Timestamp.now().toMillis(),
    historialEtapas: [{ etapa: 0, fechaEntrada: new Date().toISOString() }],
    liberado: false,
    entregado: false,
  });
};

export const updateUnit = (id, data) => {
  return updateDoc(doc(db, 'unidades', id), data);
};

export const deleteUnit = (id) => {
  if (window.confirm("¿Estás seguro de que quieres eliminar esta unidad?")) {
    return deleteDoc(doc(db, 'unidades', id));
  }
};

// --- FUNCIÓN FALTANTE AÑADIDA ---
export const uploadFile = async (file, unidadId, archivosExistentes = []) => {
  if (!file) return;
  const storageRef = ref(storage, `unidades/${unidadId}/${file.name}`);
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);

  const nuevoArchivo = {
    nombre: file.name,
    url: downloadURL,
    fecha: new Date().toISOString()
  };

  return updateUnit(unidadId, { archivos: [...archivosExistentes, nuevoArchivo] });
};


// --- Funciones para Soldadores ---

export const addSoldador = (data) => {
  return addDoc(collection(db, 'soldadores'), data);
};

export const updateSoldador = (id, data) => {
  return updateDoc(doc(db, 'soldadores', id), data);
};

export const deleteSoldador = (id) => {
  if (window.confirm("¿Estás seguro de que quieres eliminar a este soldador?")) {
    return deleteDoc(doc(db, 'soldadores', id));
  }
};