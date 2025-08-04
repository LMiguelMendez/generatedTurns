import { Link } from 'react-router-dom';
import './Navbar.css';
import { useUser } from '../../context/UserContext';

const Navbar = () => {
  const { user, logout } = useUser();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Mis Clases LM
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-links">
              Inicio
            </Link>
          </li>

          {user && (
            <>
              <li className="nav-item">
                <Link to="/appointments" className="nav-links">
                  Mis Turnos
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/createTurn" className="nav-links">
                  Crear Turno
                </Link>
              </li>
              <li className="nav-item">
                <button onClick={logout} className="nav-links logout-btn">
                  Cerrar Sesión
                </button>
              </li>
            </>
          )}

          {!user && (
            <>
              <li className="nav-item">
                <Link to="/register" className="nav-links">
                  Registro
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/login" className="nav-links">
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
