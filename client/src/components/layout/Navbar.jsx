import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function Navbar() {
  const { user, status, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          Hashnode
        </Link>
        <nav className="nav-links">
          <Link to="/tags">Tags</Link>
          {status === "authenticated" ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/settings">Settings</Link>
              <span className="nav-user">{user?.name}</span>
              <button className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : status === "guest" ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn">
                Register
              </Link>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
