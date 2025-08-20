import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ChecklistService } from './checklist.service';
import { AuthGuard } from '../common/auth.guard';
import { RolesGuard } from '../auth/roles.guard';

@Controller('admin/checklists')
@UseGuards(AuthGuard, new RolesGuard(['ADMIN']))
export class ChecklistAdminController {
  constructor(private svc: ChecklistService) {}
  @Post('import') import(@Body() payload: any) { return this.svc.import(payload); }
  @Post('export') export(@Body() q: { county: string; permitType: string }) { return this.svc.export(q.county, q.permitType); }
}
