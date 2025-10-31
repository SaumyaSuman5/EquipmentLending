import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EquipmentList from './pages/EquipmentList';
import EquipmentForm from './pages/EquipmentForm';
import RequestForm from './pages/RequestForm';
import AdminRequests from './pages/AdminRequests';
import NavBar from './components/NavBar';

function App() {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <NavBar user={user} logout={logout}/>
      <div className="container mt-4">
        <Routes>
          <Route path="/login" element={<Login setUser={setUser}/>}/>
          <Route path="/" element={user ? <Dashboard user={user}/> : <Navigate to="/login" />} />
          <Route path="/equipment" element={user ? <EquipmentList user={user}/> : <Navigate to="/login" />} />
          <Route path="/equipment/new" element={user && user.role==='admin' ? <EquipmentForm/> : <Navigate to="/" />} />
          <Route path="/request" element={user ? <RequestForm user={user}/> : <Navigate to="/login" />} />
          <Route path="/requests/admin" element={user && (user.role==='staff' || user.role==='admin') ? <AdminRequests user={user}/> : <Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App;
