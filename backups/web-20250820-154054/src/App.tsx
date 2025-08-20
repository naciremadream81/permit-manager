import { Outlet, Link } from 'react-router-dom';
export default function App() {
  return (
    <div style={{padding:20}}>
      <header style={{display:'flex',gap:16,alignItems:'center',marginBottom:12}}>
        <h3 style={{margin:0}}>Permit Manager</h3>
        <Link to="/">Packages</Link>
      </header>
      <Outlet/>
    </div>
  );
}
