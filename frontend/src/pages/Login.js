import React, { useState } from 'react';
import API from '../api';
export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const resp = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', resp.data.token);
      localStorage.setItem('user', JSON.stringify(resp.data.user));
      setUser(resp.data.user);
    } catch (e) {
      setErr(e.response?.data?.error || e.message);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2>Login</h2>
        <form onSubmit={submit}>
          <div className="mb-3">
            <input className="form-control" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
          </div>
          <div className="mb-3">
            <input className="form-control" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/>
          </div>
          <button className="btn btn-primary">Login</button>
        </form>
        {err && <div className="alert alert-danger mt-3">{err}</div>}
        <div className="mt-3">
          <strong>Demo accounts:</strong>
          <ul>
            <li>alice@student.edu / password (student)</li>
            <li>bob@staff.edu / password (staff)</li>
            <li>carol@admin.edu / password (admin)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
