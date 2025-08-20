import { useState } from 'react';
import { api } from '../lib/api';
import { Paper, Stack, TextField, Button, Alert } from '@mui/material';
export default function AdminChecklists() {
  const [json,setJson]=useState(''); const [ok,setOk]=useState<string|null>(null);
  return (
    <Paper sx={{ p:2 }}>
      <Stack spacing={1}>
        {ok && <Alert severity="success">{ok}</Alert>}
        <TextField label="Checklist JSON" multiline minRows={14} value={json} onChange={e=>setJson(e.target.value)}/>
        <Stack direction="row" spacing={1}>
          <Button onClick={async()=>{ const payload=JSON.parse(json); await api.importChecklist(payload); setOk('Imported ✔'); }}>Import</Button>
          <Button variant="outlined" onClick={()=>setJson('')}>Clear</Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
