import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from './prisma.service';
import * as bcrypt from 'bcrypt';

export const roundsOfHashing = 10;

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  //tao user moi bang createUserDto
  async create(createUserDto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      roundsOfHashing,
    );

    createUserDto.password = hashedPassword;

    return this.prisma.user.create({
      data: createUserDto,
    });
  }

  //lay tat ca user
  async findAll() {
    return this.prisma.user.findMany();
  }

  //tim user bang email (AuthService can dung ham nay)
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  //tim user bang id
  async findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  //cap nhat user bang id va updateUserDto
  async update(id: number, updateUserDto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  //xoa user bang id
  async remove(id: number) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}
