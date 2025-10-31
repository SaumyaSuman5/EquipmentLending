import React, { useEffect, useState } from 'react';
import API from '../api';
export default function EquipmentList() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    const resp = await API.get('/equipment');
    setItems(resp.data);
  };

  return (
    <div>
      <h3>Equipment</h3>
      <div className="input-group mb-3">
        <input className="form-control" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)}/>
        <button className="btn btn-outline-secondary" onClick={async ()=> {
          const resp = await API.get('/equipment', { params: { q }});
          setItems(resp.data);
        }}>Search</button>
      </div>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead><tr><th>Name</th><th>Category</th><th>Condition</th><th>Quantity</th><th>Available</th></tr></thead>
          <tbody>
            {items.map(it => <tr key={it.id}>
              <td>{it.name}</td>
              <td>{it.category}</td>
              <td>{it.condition}</td>
              <td>{it.quantity}</td>
              <td>{it.available}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
