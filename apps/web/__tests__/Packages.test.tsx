import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../src/lib/queryClient';
import Packages from '../src/routes/Packages';

describe('Packages page', () => {
  it('renders search controls', () => {
    render(<QueryClientProvider client={queryClient}><Packages/></QueryClientProvider>);
    expect(screen.getByLabelText(/Search name or address/i)).toBeTruthy();
  });
});
