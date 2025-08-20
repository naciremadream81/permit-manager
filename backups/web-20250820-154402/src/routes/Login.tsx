import { useState } from 'react';
import { Box, Paper, TextField, Button, Typography, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
export default function Login() {
  const [email,setEmail]=useState('admin@local');
  const [password,setPassword]=useState('admin123!');
  const [err,setErr]=useState<string|null>(null);
  const nav = useNavigate();
  return (
    <Box sx={{ display:'grid', placeItems:'center', minHeight:'100dvh', bgcolor:'background.default' }}>
      <Paper sx={{ p:4, width:420 }}>
        <Typography variant="h6" gutterBottom>Sign in</Typography>
        {err && <Alert severity="error" sx={{ mb:2 }}>{err}</Alert>}
        <TextField label="Email" fullWidth sx={{ mb:2 }} value={email} onChange={e=>setEmail(e.target.value)} />
        <TextField label="Password" type="password" fullWidth sx={{ mb:3 }} value={password} onChange={e=>setPassword(e.target.value)} />
        <Button fullWidth onClick={async()=>{ try{ await api.login(email,password); nav('/'); } catch(e:any){ setErr(e.message);} }}>Continue</Button>
      </Paper>
    </Box>
  );
}
