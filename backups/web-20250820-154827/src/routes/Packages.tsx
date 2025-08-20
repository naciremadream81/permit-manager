import { useQuery } from '@tanstack/react-query';
import { api, schemas } from '../lib/api';
import { Paper, Stack, TextField, MenuItem, Button, Box } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useMemo, useState } from 'react';

const columns: GridColDef[] = [
  { field: 'customer', headerName: 'Customer', flex:1, valueGetter: (v, row:any) => row.customer.name },
  { field: 'address', headerName: 'Address', flex:1.5, valueGetter: (v, row:any) => `${row.site.address1}, ${row.site.city}` },
  { field: 'type', headerName: 'Type', width:140, valueGetter: (v, row:any) => row.permitType.label },
  { field: 'status', headerName: 'Status', width:140 },
  { field: 'updatedAt', headerName: 'Updated', width:180, valueGetter: (v, row:any) => new Date(row.updatedAt).toLocaleString() }
];

export default function Packages() {
  const [q,setQ]=useState(''); const [status,setStatus]=useState('');
  const { data, isLoading, refetch } = useQuery({
    queryKey:['packages',q,status],
    queryFn: async ()=> schemas.packageList.parse(await api.listPackages(q,status))
  });
  const rows = useMemo(()=> (data??[]).map(p=>({ id:p.id, ...p })), [data]);
  return (
    <Paper sx={{ p:2 }}>
      <Stack direction="row" spacing={1} sx={{ mb:1 }}>
        <TextField size="small" label="Search name or address" value={q} onChange={e=>setQ(e.target.value)} />
        <TextField select size="small" label="Status" value={status} onChange={e=>setStatus(e.target.value)}>
          <MenuItem value="">All</MenuItem>
          {['DRAFT','IN_REVIEW','SUBMITTED','APPROVED','REJECTED','CLOSED'].map(s=><MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
        <Button onClick={()=>refetch()}>Apply</Button>
      </Stack>
      <Box sx={{ height:560 }}>
        <DataGrid rows={rows} columns={columns} disableRowSelectionOnClick onRowClick={({id})=>location.assign(`/packages/${id}`)}
          pagination pageSizeOptions={[25,50,100]} loading={isLoading}/>
      </Box>
    </Paper>
  );
}
