import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PackageSearchQuery, CreatePackageDto } from './packages.types';
import { PackageStatus } from '@prisma/client';

@Injectable()
export class PackagesService {
  constructor(private db: PrismaService) {}
  
  async search(q: PackageSearchQuery) {
    const term = q.q?.trim();
    return this.db.permitPackage.findMany({
      where: {
        AND: [
          q.status ? { status: q.status } : {},
          q.permitTypeId ? { permitTypeId: Number(q.permitTypeId) } : {},
          q.countyId ? { site: { countyId: Number(q.countyId) } } : {},
          term ? {
            OR: [
              { customer: { name: { contains: term, mode: 'insensitive' } } },
              { site: { address1: { contains: term, mode: 'insensitive' } } }
            ]
          } : {}
        ]
      },
      include: { customer: true, site: true, permitType: true },
      orderBy: { updatedAt: 'desc' },
      take: Math.min(Number(q.take ?? 50), 100)
    });
  }
  
  async create(dto: CreatePackageDto) {
    return this.db.permitPackage.create({ data: dto });
  }
  
  async get(id: string) {
    return this.db.permitPackage.findUnique({
      where: { id },
      include: { customer: true, contractor: true, site: true, checklistItems: true, filledPdfs: true, documents: true }
    });
  }
  
  async setStatus(id: string, status: PackageStatus) {
    return this.db.permitPackage.update({ where: { id }, data: { status } });
  }
}
