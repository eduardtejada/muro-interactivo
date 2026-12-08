import { useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const INITIAL_FORM = {
  usuario: "",
  clave: "",
  nombre: "",
  apellido: ""
};

export const AuthModal = ({ mode, onSwitchMode, onClose, onSuccess }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) {
      setError("");
    }
  };

  const handleModeSwitch = (nextMode) => {
    setError("");
    setForm(INITIAL_FORM);
    onSwitchMode(nextMode);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = isRegister
        ? await registerUser(form)
        : await loginUser(form);
      onSuccess(user);
    } catch (err) {
      setError(err.message || "Ocurrió un error al autenticar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isRegister ? "Crear cuenta" : "Iniciar sesión"}</h2>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Cerrar">
            ×
          </button>
        </div>

        <div className="modal-tabs">
          <button
            type="button"
            className={`tab-btn ${!isRegister ? "active" : ""}`}
            onClick={() => handleModeSwitch("login")}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={`tab-btn ${isRegister ? "active" : ""}`}
            onClick={() => handleModeSwitch("register")}
          >
            Crear cuenta
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-row">
              <label className="field">
                <span>Nombre</span>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </label>

              <label className="field">
                <span>Apellido</span>
                <input
                  type="text"
                  name="apellido"
                  value={form.apellido}
                  onChange={handleChange}
                  placeholder="Tu apellido"
                  required
                />
              </label>
            </div>
          )}

          <label className="field">
            <span>Usuario</span>
            <input
              type="text"
              name="usuario"
              value={form.usuario}
              onChange={handleChange}
              placeholder="Ej. jperez"
              autoComplete="username"
              required
            />
          </label>

          <label className="field">
            <span>Clave</span>
            <input
              type="password"
              name="clave"
              value={form.clave}
              onChange={handleChange}
              placeholder="Tu contraseña"
              autoComplete={isRegister ? "new-password" : "current-password"}
              required
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading
              ? "Procesando..."
              : isRegister
                ? "Registrarme"
                : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
};
