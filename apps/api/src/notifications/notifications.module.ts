import { Module } from '@nestjs/common';
import { Mailer } from './sender.service';
@Module({ providers: [Mailer], exports: [Mailer] })
export class NotificationsModule {}
