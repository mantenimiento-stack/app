// functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

// Esta es una función de 1ª Generación
exports.setUserRole = functions.firestore
  .document("usuarios/{userId}")
  .onCreate(async (snap, context) => {
    const userData = snap.data();
    const userId = context.params.userId;
    const userRole = userData.rol;

    try {
      await admin.auth().setCustomUserClaims(userId, { rol: userRole });
      console.log(`Custom claim de rol '${userRole}' asignado a ${userId}`);
      
      return snap.ref.set({ claimAsignado: true }, { merge: true });

    } catch (error) {
      console.error(`Error al asignar custom claim al usuario ${userId}:`, error);
      return null;
    }
  });