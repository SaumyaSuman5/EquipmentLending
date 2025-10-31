import React, { useEffect, useState } from 'react';
import API from '../api';

export default function RequestForm({ user }) {
  const [equipment, setEquipment] = useState([]);
  const [equipmentId, setEquipmentId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(()=> { (async ()=> {
    const resp = await API.get('/equipment', { params: { available: true }});
    setEquipment(resp.data);
  })(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const resp = await API.post('/requests', {
        user_id: user.id, equipment_id: equipmentId, quantity, start_date: startDate, end_date: endDate
      });
      setMsg({ type:'success', text: 'Request submitted: ' + resp.data.id });
    } catch (err) {
      setMsg({ type:'error', text: err.response?.data?.error || err.message });
    }
  };

  return (
    <div>
      <h3>Request Equipment</h3>
      <form onSubmit={submit}>
        <div className="mb-3">
          <select className="form-select" value={equipmentId} onChange={e=>setEquipmentId(e.target.value)}>
            <option value="">Select equipment</option>
            {equipment.map(eq => <option value={eq.id} key={eq.id}>{eq.name} (avail: {eq.available})</option>)}
          </select>
        </div>
        <div className="mb-3">
          <input className="form-control" type="number" min="1" value={quantity} onChange={e=>setQuantity(parseInt(e.target.value))}/>
        </div>
        <div className="mb-3">
          <label>Start Date</label>
          <input className="form-control" type="date" value={startDate} onChange={e=>setStartDate(e.target.value)}/>
        </div>
        <div className="mb-3">
          <label>End Date</label>
          <input className="form-control" type="date" value={endDate} onChange={e=>setEndDate(e.target.value)}/>
        </div>
        <button className="btn btn-primary" type="submit">Submit Request</button>
      </form>
      {msg && <div className={`alert mt-3 ${msg.type==='success' ? 'alert-success' : 'alert-danger'}`}>{msg.text}</div>}
    </div>
  );
}
