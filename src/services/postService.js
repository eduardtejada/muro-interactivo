import {
  addDoc,
  collection,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase";

const POSTS_COLLECTION = "publicaciones";

const getPostsQuery = () =>
  query(collection(db, POSTS_COLLECTION), orderBy("createdAt", "desc"));

const mapSnapshot = (snapshot) =>
  snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }));

export const fetchPosts = async () => {
  if (!isFirebaseConfigured) {
    return [];
  }

  const snapshot = await getDocs(getPostsQuery());
  return mapSnapshot(snapshot);
};

export const subscribeToPosts = (onChange, onError) => {
  if (!isFirebaseConfigured) {
    onChange([]);
    return () => {};
  }

  let active = true;

  fetchPosts()
    .then((posts) => {
      if (active) {
        onChange(posts);
      }
    })
    .catch((error) => {
      if (active && onError) {
        onError(error);
      }
    });

  const unsubscribe = onSnapshot(
    getPostsQuery(),
    (snapshot) => {
      if (active) {
        onChange(mapSnapshot(snapshot));
      }
    },
    async (error) => {
      try {
        const posts = await fetchPosts();
        if (active) {
          onChange(posts);
        }
      } catch {
        if (active && onError) {
          onError(error);
        }
      }
    }
  );

  return () => {
    active = false;
    unsubscribe();
  };
};

export const createPost = async ({ titulo, contenido, user }) => {
  if (!isFirebaseConfigured) {
    throw new Error("Configura tus credenciales de Firebase en src/firebase.js antes de publicar.");
  }

  if (!user || !user.id) {
    throw new Error("Debes iniciar sesión para publicar.");
  }

  const cleanContenido = contenido.trim();
  const cleanTitulo = titulo.trim();

  if (!cleanContenido) {
    throw new Error("Escribe el contenido de tu publicación.");
  }

  await addDoc(collection(db, POSTS_COLLECTION), {
    titulo: cleanTitulo,
    contenido: cleanContenido,
    autorId: user.id,
    autorUsuario: user.usuario,
    autorNombre: `${user.nombre} ${user.apellido}`,
    createdAt: serverTimestamp()
  });
};
