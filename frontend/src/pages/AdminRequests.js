import React, { useEffect, useState } from 'react';
import API from '../api';

export default function AdminRequests({ user }) {
  const [requests, setRequests] = useState([]);
  useEffect(()=> fetchRequests(), []);
  const fetchRequests = async () => {
    const resp = await API.get('/requests');
    setRequests(resp.data);
  };

  const approve = async (id) => {
    try {
      await API.post(`/requests/${id}/approve`, { approver_id: user.id });
      fetchRequests();
    } catch (e) { alert(e.response?.data?.error || e.message); }
  };

  const reject = async (id) => {
    try {
      await API.post(`/requests/${id}/reject`, { approver_id: user.id });
      fetchRequests();
    } catch (e) { alert(e.response?.data?.error || e.message); }
  };

  return (
    <div>
      <h3>Requests</h3>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead><tr><th>User</th><th>Equipment</th><th>Qty</th><th>Period</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {requests.map(r => <tr key={r.id}>
              <td>{r.user_name}</td>
              <td>{r.equipment_name}</td>
              <td>{r.quantity}</td>
              <td>{r.start_date} → {r.end_date}</td>
              <td>{r.status}</td>
              <td>
                {r.status==='pending' && <>
                  <button className="btn btn-success btn-sm me-2" onClick={()=>approve(r.id)}>Approve</button>
                  <button className="btn btn-danger btn-sm" onClick={()=>reject(r.id)}>Reject</button>
                </>}
              </td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
