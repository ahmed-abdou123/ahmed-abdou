import { Link } from 'react-router-dom';

function Header({ user, onLogout }) {
  return (
    <header className="site-header">
      <div className="brand">
        <Link to="/">E-business</Link>
      </div>
      <nav className="nav-links">
        <Link to="/">Shop</Link>
        <Link to="/cart">Cart</Link>
        {user ? (
          <>
            <span className="user-name">Hello, {user.name}</span>
            <button type="button" className="btn-link" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
