import React from 'react';
import { Link } from 'react-router-dom';
export default function Dashboard({ user }) {
  return (
    <div>
      <h2>Welcome, {user.name} ({user.role})</h2>
      <div className="list-group mt-3">
        <Link to="/equipment" className="list-group-item list-group-item-action">Browse Equipment</Link>
        <Link to="/request" className="list-group-item list-group-item-action">Request Equipment</Link>
        {user.role==='admin' && <Link to="/equipment/new" className="list-group-item list-group-item-action">Add Equipment</Link>}
        {(user.role==='staff' || user.role==='admin') && <Link to="/requests/admin" className="list-group-item list-group-item-action">Approve Requests</Link>}
      </div>
    </div>
  );
}
