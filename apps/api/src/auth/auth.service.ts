import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as jwt from 'jsonwebtoken';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private db: PrismaService) {}
  async login(email: string, password: string) {
    const user = await this.db.user.findUnique({ where: { email }});
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    const token = jwt.sign({ sub: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET || 'dev', { expiresIn: '7d' });
    return { token, user: { id: user.id, email: user.email, displayName: user.displayName, role: user.role } };
  }
  async verify(token?: string) {
    if (!token) return null;
    try { return jwt.verify(token, process.env.JWT_SECRET || 'dev') as any; }
    catch { return null; }
  }
}
