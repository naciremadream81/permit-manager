import { z } from 'zod';
const API = import.meta.env.VITE_API_BASE_URL ?? '/api';

async function http<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${url}`, { credentials: 'include', headers: { 'Content-Type': 'application/json', ...(init?.headers||{}) }, ...init });
  if (!res.ok) { const text = await res.text(); throw new Error(text || `HTTP ${res.status}`); }
  return res.json() as Promise<T>;
}
export const schemas = {
  packageList: z.array(z.object({
    id: z.string(), status: z.string(), updatedAt: z.string(),
    number: z.string().nullable().optional(),
    customer: z.object({ id: z.string(), name: z.string() }),
    site: z.object({ id: z.string(), address1: z.string(), city: z.string(), countyId: z.number() }),
    permitType: z.object({ id: z.number(), label: z.string(), code: z.string() })
  }))
};
export const api = {
  me: () => http('/auth/me'),
  login: (email: string, password: string) => http('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  listPackages: (q: string, status: string) => http(`/packages?q=${encodeURIComponent(q)}&status=${encodeURIComponent(status)}`),
  getPackage: (id: string) => http(`/packages/${id}`),
  setStatus: (id: string, status: string) => http(`/packages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  importChecklist: (payload: unknown) => http('/admin/checklists/import', { method: 'POST', body: JSON.stringify(payload) })
};
