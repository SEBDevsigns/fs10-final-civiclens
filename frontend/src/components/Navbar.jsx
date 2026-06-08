import { Link, NavLink, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/api.js';
import { MapPinHouse } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">CivicLens
        <MapPinHouse size={48} color="black" strokeWidth={3} />
      </Link>
      <nav>
        {/* {user && <span className="welcome">{user.fullName}</span>} */}
        <NavLink to="/issues">Issues</NavLink>
        {user && <NavLink to="/issues/new">Create Issue</NavLink>}
        {!user && <NavLink to="/login">Login</NavLink>}
        {!user && <NavLink to="/register">Register</NavLink>}
        {user && <span className="welcome">{user.fullName}</span>}
        {user && <button className='logoutBtn' onClick={handleLogout}>Logout</button>}
      </nav>
    </header>
  );
}
