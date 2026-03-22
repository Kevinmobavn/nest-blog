// auth.service.ts
import { Injectable } from '@nestjs/common';
import { UserService } from '../users/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/RegisterDto';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) { }

  async validateUser(
    email: string,
    pass: string,
  ): Promise<Omit<User, 'password'> | null> {
    const user = await this.userService.findByEmail(email);
    if (!user) return null;

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) return null;

    const { password: _password, ...result } = user; // bỏ password
    return result;
  }

  async login(user: Omit<User, 'password'>) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async register(dto: RegisterDto) {
    // UserService.create sẽ đảm nhiệm việc mã hóa mật khẩu.
    // Chúng ta chỉ cần truyền trực tiếp DTO.
    const user = await this.userService.create(dto);

    const { password: _password, ...result } = user;

    return this.login(result);
  }
}
