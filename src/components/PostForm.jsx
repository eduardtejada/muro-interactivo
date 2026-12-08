import { useState } from "react";
import { createPost } from "../services/postService";

export const PostForm = ({ user, onPostCreated }) => {
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createPost({ titulo, contenido, user });
      setTitulo("");
      setContenido("");
      if (onPostCreated) {
        await onPostCreated();
      }
    } catch (err) {
      setError(err.message || "No se pudo publicar el post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card post-form-card">
      <div className="post-form-header">
        <h2>Nueva publicación</h2>
        <span className="posting-as">Publicando como @{user.usuario}</span>
      </div>

      <form className="post-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Título (opcional)"
          maxLength={120}
        />

        <textarea
          rows={3}
          value={contenido}
          onChange={(e) => {
            setContenido(e.target.value);
            if (error) {
              setError("");
            }
          }}
          placeholder="¿Qué quieres compartir con todos?"
          required
        />

        {error && <p className="form-error">{error}</p>}

        <div className="post-form-footer">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Publicando..." : "Publicar"}
          </button>
        </div>
      </form>
    </section>
  );
};
