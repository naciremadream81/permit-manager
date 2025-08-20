import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import Packages from './routes/Packages';
import PackageDetail from './routes/PackageDetail';
import PdfMapper from './routes/PdfMapper';

const router = createBrowserRouter([
  { path: '/', element: <App/>, children: [
    { index: true, element: <Packages/> },
    { path: 'packages/:id', element: <PackageDetail/> },
    { path: 'templates/:id/map', element: <PdfMapper/> }
  ]}
]);

const qc = new QueryClient();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={qc}>
      <RouterProvider router={router}/>
    </QueryClientProvider>
  </StrictMode>
);
