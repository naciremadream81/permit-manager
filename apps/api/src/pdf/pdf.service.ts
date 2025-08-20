import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PDFDocument } from 'pdf-lib';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

@Injectable()
export class PdfService {
  constructor(private db: PrismaService) {}
  private root() { return process.env.FILE_ROOT || '/srv/permit-data'; }

  async fill(packageId: string, templateId: string, flatten = true) {
    const pkg = await this.db.permitPackage.findUnique({
      where: { id: packageId },
      include: { customer: true, contractor: true, site: { include: { county: true } } }
    });
    if (!pkg) throw new NotFoundException('Package not found');
    const tpl = await this.db.pDFTemplate.findUnique({ where: { id: templateId }});
    if (!tpl) throw new NotFoundException('Template not found');

    const bytes = await fs.readFile(tpl.filePath);
    const pdfDoc = await PDFDocument.load(bytes);
    const form = pdfDoc.getForm();

    const ctx: Record<string, any> = { pkg, customer: pkg.customer, contractor: pkg.contractor, site: pkg.site, county: pkg.site.county };
    const map = tpl.fieldMap as Record<string, string>;
    for (const [field, key] of Object.entries(map)) {
      let f; try { f = form.getField(field); } catch { continue; }
      const val = key.split('.').reduce((o, k) => (o ? o[k] : undefined), ctx);
      // @ts-ignore
      if (typeof f.setText === 'function') f.setText(String(val ?? ''));
      // @ts-ignore
      else if (typeof f.check === 'function') (val ? f.check() : f.uncheck());
    }
    if (flatten) form.flatten();

    const outDir = path.join(this.root(), 'filled', packageId);
    await fs.mkdir(outDir, { recursive: true });
    const outPath = path.join(outDir, `${Date.now()}--${tpl.name}.pdf`);
    await fs.writeFile(outPath, await pdfDoc.save());

    return this.db.filledPdf.create({ data: { packageId, templateId, filePath: outPath } });
  }
}
