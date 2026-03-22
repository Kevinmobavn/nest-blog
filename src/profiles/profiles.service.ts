import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async create(createProfileDto: CreateProfileDto) {
    return this.prisma.profile.create({
      data: {
        bio: createProfileDto.bio,
        avatar: createProfileDto.avatar,
        website: createProfileDto.website,
        user: { connect: { id: createProfileDto.userId } },
      },
    });
  }

  async findAll() {
    return this.prisma.profile.findMany();
  }

  async findOne(id: number) {
    return this.prisma.profile.findUnique({
      where: { id },
    });
  }

  async findByUserId(userId: number) {
    return this.prisma.profile.findUnique({
      where: { userId },
    });
  }

  async update(id: number, updateProfileDto: UpdateProfileDto) {
    return this.prisma.profile.update({
      where: { id },
      data: updateProfileDto,
    });
  }

  async remove(id: number) {
    return this.prisma.profile.delete({
      where: { id },
    });
  }
}
