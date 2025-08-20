import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import PackageDetail from '../src/routes/PackageDetail';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../src/lib/queryClient';

describe('PackageDetail skeleton', () => {
  it('mounts without data crash (placeholder)', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/packages/123']}>
          <Routes><Route path="/packages/:id" element={<PackageDetail/>}/></Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );
    expect(true).toBe(true);
  });
});
