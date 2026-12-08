import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase";

const USERS_COLLECTION = "usuarios";
const SESSION_KEY = "muro_interactivo_usuario";

const assertConfigured = () => {
  if (!isFirebaseConfigured) {
    throw new Error("Configura tus credenciales de Firebase en src/firebase.js antes de continuar.");
  }
};

export const getStoredSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveSession = (user) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

export const registerUser = async ({ usuario, clave, nombre, apellido }) => {
  assertConfigured();

  const cleanUsuario = usuario.trim().toLowerCase();
  const cleanNombre = nombre.trim();
  const cleanApellido = apellido.trim();

  if (!cleanUsuario || !clave || !cleanNombre || !cleanApellido) {
    throw new Error("Todos los campos son obligatorios.");
  }

  const usersRef = collection(db, USERS_COLLECTION);
  const existingQuery = query(usersRef, where("usuario", "==", cleanUsuario));
  const existingSnapshot = await getDocs(existingQuery);

  if (!existingSnapshot.empty) {
    throw new Error("Ese nombre de usuario ya está registrado.");
  }

  const docRef = await addDoc(usersRef, {
    usuario: cleanUsuario,
    clave,
    nombre: cleanNombre,
    apellido: cleanApellido,
    createdAt: serverTimestamp()
  });

  const sessionUser = {
    id: docRef.id,
    usuario: cleanUsuario,
    nombre: cleanNombre,
    apellido: cleanApellido
  };

  saveSession(sessionUser);
  return sessionUser;
};

export const loginUser = async ({ usuario, clave }) => {
  assertConfigured();

  const cleanUsuario = usuario.trim().toLowerCase();

  if (!cleanUsuario || !clave) {
    throw new Error("Debes ingresar usuario y clave.");
  }

  const usersRef = collection(db, USERS_COLLECTION);
  const userQuery = query(usersRef, where("usuario", "==", cleanUsuario));
  const snapshot = await getDocs(userQuery);

  if (snapshot.empty) {
    throw new Error("Usuario o clave incorrectos.");
  }

  const userDoc = snapshot.docs[0];
  const data = userDoc.data();

  if (data.clave !== clave) {
    throw new Error("Usuario o clave incorrectos.");
  }

  const sessionUser = {
    id: userDoc.id,
    usuario: data.usuario,
    nombre: data.nombre,
    apellido: data.apellido
  };

  saveSession(sessionUser);
  return sessionUser;
};
