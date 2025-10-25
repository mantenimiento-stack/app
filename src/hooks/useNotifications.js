// src/hooks/useNotifications.js

import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';

export const useNotifications = (userRole) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!userRole) return;

    // Creamos una consulta que busca notificaciones
    // donde el array 'roles' contenga el rol del usuario actual.
    const q = query(
      collection(db, "notifications"),
      where("roles", "array-contains", userRole),
      orderBy("timestamp", "desc") // Las más nuevas primero
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const notifs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNotifications(notifs);
    });

    return () => unsubscribe(); // Limpiamos la suscripción al desmontar
  }, [userRole]);

  return notifications;
};