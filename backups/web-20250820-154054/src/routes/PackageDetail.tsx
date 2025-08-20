import { useQuery } from '@tanstack/react-query';
import { api } from '../lib';
import { useParams } from 'react-router-dom';
export default function PackageDetail() {
  const { id } = useParams();
  const { data } = useQuery({ queryKey: ['pkg', id], queryFn: ()=> api(`/packages/${id}`)});
  if (!data) return <div>Loading…</div>;
  return (
    <div>
      <h2>{data.customer?.name} — {data.permitType?.label}</h2>
      <div>{data.site?.address1}, {data.site?.city}</div>
      <h3>Checklist</h3>
      <ul>{data.checklistItems?.sort((a:any,b:any)=>a.order-b.order).map((c:any)=> <li key={c.id}>{c.label}{c.required?' *':''}</li>)}</ul>
      <h3>Documents</h3>
      <ul>{data.documents?.map((d:any)=> <li key={d.id}>{d.name}</li>)}</ul>
    </div>
  );
}
