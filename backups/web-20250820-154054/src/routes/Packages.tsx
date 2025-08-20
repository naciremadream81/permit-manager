import { useQuery } from '@tanstack/react-query';
import { api } from '../lib';
import { useState } from 'react';

export default function Packages() {
  const [q, setQ] = useState(''); const [status, setStatus] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['packages', q, status],
    queryFn: () => api(`/packages?q=${encodeURIComponent(q)}&status=${status}`)
  });
  return (
    <div>
      <div style={{display:'flex', gap:8, marginBottom:8}}>
        <input placeholder="Search name or address" value={q} onChange={e=>setQ(e.target.value)}/>
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {['DRAFT','IN_REVIEW','SUBMITTED','APPROVED','REJECTED','CLOSED'].map(s=><option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {isLoading ? 'Loading…' : (
        <table>
          <thead><tr><th>Customer</th><th>Address</th><th>Type</th><th>Status</th></tr></thead>
          <tbody>
            {data?.map((p:any)=>(
              <tr key={p.id} onClick={()=>location.assign(`/packages/${p.id}`)} style={{cursor:'pointer'}}>
                <td>{p.customer?.name}</td>
                <td>{p.site?.address1}</td>
                <td>{p.permitType?.label}</td>
                <td>{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
