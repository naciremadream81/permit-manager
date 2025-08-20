import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private roles: ('ADMIN'|'USER')[]) {}
  canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    if (!req.user) throw new ForbiddenException('Not authenticated');
    if (this.roles.includes(req.user.role)) return true;
    throw new ForbiddenException('Insufficient role');
  }
}
