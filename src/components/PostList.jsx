const formatDate = (timestamp) => {
  if (!timestamp || typeof timestamp.toDate !== "function") {
    return "Justo ahora";
  }

  return timestamp.toDate().toLocaleString("es-DO", {
    dateStyle: "medium",
    timeStyle: "short"
  });
};

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "?";
  }
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
};

export const PostList = ({ posts, loading, error, onRetry }) => {
  if (loading) {
    return (
      <div className="card state-card">
        <p>Cargando publicaciones...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card state-card error-card">
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn btn-secondary" onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="card state-card">
        <p>Aún no hay publicaciones en el muro. ¡Sé el primero en publicar!</p>
      </div>
    );
  }

  return (
    <section className="posts-list">
      {posts.map((post) => (
        <article key={post.id} className="card post-card">
          <header className="post-meta">
            <div className="avatar">{getInitials(post.autorNombre)}</div>
            <div className="author-info">
              <strong>{post.autorNombre || "Usuario"}</strong>
              <span>
                @{post.autorUsuario || "anonimo"} · {formatDate(post.createdAt)}
              </span>
            </div>
          </header>

          {post.titulo && <h3 className="post-title">{post.titulo}</h3>}
          <p className="post-content">{post.contenido}</p>
        </article>
      ))}
    </section>
  );
};
