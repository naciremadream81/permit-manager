import { Injectable } from '@nestjs/common';
import nodemailer from 'nodemailer';

@Injectable()
export class Mailer {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  });
  async send(to: string, subject: string, html: string, text?: string) {
    if (!process.env.SMTP_HOST) return;
    await this.transporter.sendMail({ from: process.env.SMTP_FROM || process.env.SMTP_USER, to, subject, html, text });
  }
}
