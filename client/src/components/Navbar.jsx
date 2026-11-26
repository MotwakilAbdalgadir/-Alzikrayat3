import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={close}>
          Alzikrayat
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/gallery" onClick={close}>Gallery</NavLink>
          {user && <NavLink to="/add" onClick={close}>Add Photo</NavLink>}

          <div className="nav-user">
            {user ? (
              <>
                <span className="greeting">Hi {user.firstName}</span>
                <button className="btn btn-small btn-outline" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="greeting" onClick={close}>
                Please Login
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
