import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-mark">EMS</span>
        <span className="navbar-title">Employee Records</span>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>
          Dashboard
        </Link>
        <Link to="/employees" className={isActive('/employees') ? 'active' : ''}>
          Employees
        </Link>
        {isAdmin() && (
          <Link to="/departments" className={isActive('/departments') ? 'active' : ''}>
            Departments
          </Link>
        )}
      </div>

      <div className="navbar-user">
        <span className="navbar-username">
          {user.username} <span className="navbar-role">{user.role}</span>
        </span>
        <button className="btn-logout" onClick={handleLogout}>
          Sign out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
