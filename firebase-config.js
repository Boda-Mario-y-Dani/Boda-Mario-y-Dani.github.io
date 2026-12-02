/**
 * ============================================================
 * firebase-config.js — Boda Daniela & Mario
 * ============================================================
 * Configuración web de Firebase.
 * Estas claves son públicas por diseño para apps web estáticas
 * (GitHub Pages); la seguridad real viene de las Reglas de
 * Firestore, las Reglas de Storage y App Check.
 * ============================================================
 */

export const firebaseConfig = {
  apiKey: "AIzaSyCDZpnITz7i-u5UP9Njw2VonGwvy34bVNY",
  authDomain: "boda-mario-y-dani.firebaseapp.com",
  projectId: "boda-mario-y-dani",
  storageBucket: "boda-mario-y-dani.firebasestorage.app",
  messagingSenderId: "385127968659",
  appId: "1:385127968659:web:b0f39e936181b7887a0266"
};

export const EVENTO_ID = "boda-mario-y-dani";
export const STORAGE_BASE_PATH = `bodas/${EVENTO_ID}`;
export const FIRESTORE_COLLECTION = "fotos_boda";
