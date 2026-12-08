export const Navbar = ({ user, onOpenAuth, onLogout }) => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <span className="brand-badge">ITLA</span>
          <span className="brand-title">Muro Interactivo</span>
        </div>

        <nav className="navbar-actions">
          {user ? (
            <div className="user-menu">
              <span className="user-pill">
                {user.nombre} {user.apellido} <small>@{user.usuario}</small>
              </span>
              <button type="button" className="btn btn-secondary" onClick={onLogout}>
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onOpenAuth("login")}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenAuth("register")}
              >
                Crear cuenta
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};
