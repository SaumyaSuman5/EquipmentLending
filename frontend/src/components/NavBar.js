import React from 'react';
import { Link } from 'react-router-dom';
export default function NavBar({ user, logout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="navbar-brand" to="/">EquipLend</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/equipment">Equipment</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/request">Request</Link></li>
          </ul>
          <div className="d-flex">
            {user ? <div>Hi <strong>{user.name}</strong> &nbsp; <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Logout</button></div> : <Link className="btn btn-primary" to="/login">Login</Link>}
          </div>
        </div>
      </div>
    </nav>
  );
}
