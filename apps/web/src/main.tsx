import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { theme } from './lib/theme';
import { queryClient } from './lib/queryClient';
import App from './App';
import Login from './routes/Login';
import Dashboard from './routes/Dashboard';
import Packages from './routes/Packages';
import PackageDetail from './routes/PackageDetail';
import AdminChecklists from './routes/AdminChecklists';
import PdfMapper from './routes/PdfMapper';

const router = createBrowserRouter([
  { path: '/login', element: <Login/> },
  { path: '/', element: <App/>, children: [
      { index: true, element: <Dashboard/> },
      { path: 'packages', element: <Packages/> },
      { path: 'packages/:id', element: <PackageDetail/> },
      { path: 'admin/checklists', element: <AdminChecklists/> },
      { path: 'templates/:id/map', element: <PdfMapper/> }
  ]}
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router}/>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
);
