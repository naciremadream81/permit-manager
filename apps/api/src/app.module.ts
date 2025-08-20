import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { PackagesModule } from './packages/packages.module';
import { PdfModule } from './pdf/pdf.module';
import { ChecklistModule } from './checklist/checklist.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [PrismaModule, AuthModule, PackagesModule, PdfModule, ChecklistModule, NotificationsModule],
})
export class AppModule {}
