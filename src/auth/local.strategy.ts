// src/auth/local.strategy.ts

import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User } from '@prisma/client';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      usernameField: 'email',
    });
  }

  async validate(
    email: string,
    password: string,
  ): Promise<Omit<User, 'password'>> {
    console.log('LOCAL STRATEGY HIT');
    console.log('EMAIL:', email);
    console.log('PASSWORD:', password);

    const user = await this.authService.validateUser(email, password);

    console.log('USER AFTER VALIDATE:', user);

    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }
}