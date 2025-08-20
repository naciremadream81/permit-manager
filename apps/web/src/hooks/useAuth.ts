import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
export function useAuth() {
  const q = useQuery({ queryKey: ['me'], queryFn: api.me });
  return { user: q.data, loading: q.isLoading };
}
