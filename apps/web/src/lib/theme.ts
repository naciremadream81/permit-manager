import { createTheme } from '@mui/material/styles';
export const theme = createTheme({
  palette: { mode: 'light', primary: { main: '#0B6BCB' }, secondary: { main: '#22A699' }, background: { default: '#F7F9FC' } },
  shape: { borderRadius: 10 },
  components: { MuiButton: { defaultProps: { variant: 'contained' } }, MuiTextField: { defaultProps: { size: 'small' } } }
});
