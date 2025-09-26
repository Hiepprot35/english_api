import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ENV } from 'src/config/constants';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader) return false;

    const token = authHeader.split(' ')[1];
    console.log(
      ENV.JWT_SECRET_ACCESS,
      token,
      'ENV.JWT_SECRET_ACCESS ENV.JWT_SECRET_ACCESS ENV.JWT_SECRET_ACCESS ',
    );
    try {
      const decoded = this.jwtService.verify(token, { secret: ENV.JWT_SECRET_ACCESS });
      request.user = decoded;
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }
}
