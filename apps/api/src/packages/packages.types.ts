import { PackageStatus } from '@prisma/client';

export interface PackageSearchQuery {
  q?: string;
  status?: PackageStatus;
  permitTypeId?: string | number;
  countyId?: string | number;
  take?: string | number;
}

export interface CreatePackageDto {
  customerId: string;
  siteId: string;
  permitTypeId: number;
  createdById: string;
  contractorId?: string;
  number?: string;
  priority?: number;
  dueDate?: Date;
  notes?: string;
}

export interface UpdateStatusDto {
  status: PackageStatus;
}

export interface PackageResponse {
  id: string;
  number?: string;
  status: PackageStatus;
  priority: number;
  dueDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  customer: {
    id: string;
    name: string;
    email?: string;
  };
  site: {
    id: string;
    address1: string;
    city: string;
    countyId: number;
  };
  permitType: {
    id: number;
    code: string;
    label: string;
  };
}
