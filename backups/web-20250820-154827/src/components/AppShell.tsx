import { PropsWithChildren } from 'react';
import { AppBar, Toolbar, Typography, Box, Container, IconButton } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';

export default function AppShell({ children }: PropsWithChildren) {
  const nav = useNavigate();
  return (
    <Box sx={{ display:'flex', minHeight:'100vh', bgcolor:'background.default' }}>
      <AppBar elevation={0} color="inherit" position="sticky" sx={{ borderBottom: '1px solid #e0e0e0' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flex:1 }}>Permit Manager</Typography>
          <IconButton aria-label="logout" onClick={()=>{ fetch('/api/auth/logout',{method:'POST',credentials:'include'}).then(()=>nav('/login')); }}>
            <LogoutIcon/>
          </IconButton>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py:3 }}>{children}</Container>
    </Box>
  );
}
