import { useCallback, useEffect, useState } from "react";
import { AuthModal } from "./components/AuthModal";
import { Navbar } from "./components/Navbar";
import { PostForm } from "./components/PostForm";
import { PostList } from "./components/PostList";
import { isFirebaseConfigured } from "./firebase";
import { clearSession, getStoredSession } from "./services/authService";
import { fetchPosts, subscribeToPosts } from "./services/postService";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => getStoredSession());
  const [authMode, setAuthMode] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(isFirebaseConfigured);
  const [postsError, setPostsError] = useState("");

  const reloadPosts = useCallback(async () => {
    try {
      const items = await fetchPosts();
      setPosts(items);
      setPostsError("");
    } catch (error) {
      setPostsError(
        error?.message
          ? `No se pudieron cargar las publicaciones: ${error.message}`
          : "No se pudieron cargar las publicaciones desde Firebase."
      );
    } finally {
      setLoadingPosts(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToPosts(
      (items) => {
        setPosts(items);
        setLoadingPosts(false);
        setPostsError("");
      },
      (error) => {
        setLoadingPosts(false);
        setPostsError(
          error?.message
            ? `No se pudieron cargar las publicaciones: ${error.message}`
            : "No se pudieron cargar las publicaciones desde Firebase."
        );
      }
    );

    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    clearSession();
    setUser(null);
  };

  const handleAuthSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    setAuthMode(null);
  };

  return (
    <div className="app-shell">
      <Navbar
        user={user}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onLogout={handleLogout}
      />

      <main className="main-container">
        {!isFirebaseConfigured && (
          <div className="card config-banner">
            <strong>Firebase no configurado:</strong> agrega tus credenciales en{" "}
            <code>src/firebase.js</code> (o variables <code>VITE_FIREBASE_*</code>) para
            habilitar el registro, inicio de sesión y publicaciones.
          </div>
        )}

        {user ? (
          <PostForm user={user} onPostCreated={reloadPosts} />
        ) : (
          <section className="card guest-banner">
            <div>
              <h2>Bienvenido al Muro Interactivo</h2>
              <p>
                Puedes leer todas las publicaciones libremente. Inicia sesión o crea una
                cuenta para publicar nuevos posts.
              </p>
            </div>
            <div className="guest-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setAuthMode("login")}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setAuthMode("register")}
              >
                Crear cuenta
              </button>
            </div>
          </section>
        )}

        <div className="feed-header">
          <h2>Publicaciones recientes</h2>
          <span className="post-count">{posts.length}</span>
        </div>

        <PostList
          posts={posts}
          loading={loadingPosts}
          error={postsError}
          onRetry={reloadPosts}
        />
      </main>

      {authMode && (
        <AuthModal
          mode={authMode}
          onSwitchMode={setAuthMode}
          onClose={() => setAuthMode(null)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

export default App;
