import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';

/* n assembliw les modules mta3 l auth lkol
(controllers, services, strategies) + (UsersModule) 
+ modules de token (JwtModule) */

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      // "mysecretkey" fallback au cas ou jwt_secret mahiech defined fil .env ama hia defined 
      secret: process.env.JWT_SECRET || 'mySecretKey',
      // for security purposes, generalement l expiration tkoun a9al men 1j
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}  