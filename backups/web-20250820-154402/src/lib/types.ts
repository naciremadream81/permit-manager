export type Role = 'ADMIN' | 'USER';
export type PackageStatus = 'DRAFT'|'IN_REVIEW'|'SUBMITTED'|'APPROVED'|'REJECTED'|'CLOSED';
export interface County { id: number; name: string; }
export interface PermitType { id: number; code: string; label: string; }
export interface Customer { id: string; name: string; email?: string; phone?: string; }
export interface SiteAddress { id: string; address1: string; city: string; countyId: number; }
export interface PermitPackage {
  id: string; status: PackageStatus; number?: string | null;
  customer: Customer; site: SiteAddress; permitType: PermitType;
  dueDate?: string | null; updatedAt: string;
}
