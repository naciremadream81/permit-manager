import { Controller, Post, Body, Res, Get, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Response, Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private svc: AuthService) {}
  @Post('login')
  async login(@Body() dto: { email: string; password: string }, @Res({ passthrough: true }) res: Response) {
    const { token, user } = await this.svc.login(dto.email, dto.password);
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7*24*3600*1000 });
    return { user };
  }
  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) { res.clearCookie('token'); return { ok: true }; }
  @Get('me')
  async me(@Req() req: Request) {
    const token = (req as any).cookies?.token;
    const payload = await this.svc.verify(token);
    return payload ? payload : { anonymous: true };
  }
}
