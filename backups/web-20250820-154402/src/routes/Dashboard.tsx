import { Grid, Paper, Typography } from '@mui/material';
export default function Dashboard() {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}><Paper sx={{ p:2 }}>
        <Typography variant="subtitle1">My Queue</Typography>
        <Typography color="text.secondary">Quick snapshot (coming soon)</Typography>
      </Paper></Grid>
      <Grid item xs={12} md={6}><Paper sx={{ p:2 }}>
        <Typography variant="subtitle1">Upcoming Deadlines</Typography>
        <Typography color="text.secondary">Calendar view (coming soon)</Typography>
      </Paper></Grid>
    </Grid>
  );
}
