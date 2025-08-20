import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChecklistService {
  constructor(private db: PrismaService) {}
  async import(payload: any) {
    const county = await this.db.county.findFirst({ where: { name: payload.county }});
    const type = await this.db.permitType.findFirst({ where: { code: payload.permitType }});
    if (!county || !type) throw new Error('Bad county or permitType');
    await this.db.checklistTemplate.deleteMany({ where: { countyId: county.id, permitTypeId: type.id }});
    for (const t of payload.templates) {
      const tpl = await this.db.checklistTemplate.create({ data: { countyId: county.id, permitTypeId: type.id, title: t.title, order: t.order ?? 0 }});
      await this.db.checklistItem.createMany({
        data: t.items.map((i: any, idx: number) => ({ templateId: tpl.id, label: i.label, required: i.required ?? true, order: i.order ?? idx }))
      });
    }
    return { ok: true };
  }
  async export(countyName: string, permitTypeCode: string) {
    const county = await this.db.county.findFirst({ where: { name: countyName }});
    const type = await this.db.permitType.findFirst({ where: { code: permitTypeCode }});
    if (!county || !type) throw new Error('Bad county or permitType');
    const tpls = await this.db.checklistTemplate.findMany({ where: { countyId: county.id, permitTypeId: type.id }, include: { items: true }, orderBy: { order: 'asc' }});
    return { version: 1, county: county.name, permitType: type.code, templates: tpls.map(t => ({ title: t.title, order: t.order, items: t.items.sort((a,b)=>a.order-b.order).map(i => ({ label: i.label, required: i.required, order: i.order })) })) };
  }
}
