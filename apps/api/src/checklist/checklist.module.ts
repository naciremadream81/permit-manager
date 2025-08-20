import { Module } from '@nestjs/common';
import { ChecklistService } from './checklist.service';
import { ChecklistAdminController } from './checklist.controller';
@Module({ providers: [ChecklistService], controllers: [ChecklistAdminController] })
export class ChecklistModule {}
