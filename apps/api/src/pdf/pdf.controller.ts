import { Controller, Post, Param, Query, UseGuards } from '@nestjs/common';
import { PdfService } from './pdf.service';
import { AuthGuard } from '../common/auth.guard';

@Controller()
@UseGuards(AuthGuard)
export class PdfController {
  constructor(private svc: PdfService) {}
  @Post('packages/:id/fill-pdf/:templateId')
  fill(@Param('id') id: string, @Param('templateId') templateId: string, @Query('flatten') flatten = 'true') {
    return this.svc.fill(id, templateId, flatten !== 'false');
  }
}
