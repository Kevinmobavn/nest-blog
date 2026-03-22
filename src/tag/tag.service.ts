import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TagService {
  constructor(private prisma: PrismaService) {}

  // 🔥 CREATE TAG
  async create(dto: CreateTagDto) {
    try {
      return await this.prisma.tag.create({
        data: {
          name: dto.name,
          slug: dto.slug,
        },
      });
    } catch {
      throw new ConflictException('Tag name or slug already exists');
    }
  }

  // 🔥 GET ALL (WITH PAGINATION)
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.tag.findMany({
        skip,
        take: limit,
        orderBy: { id: 'desc' },
      }),
      this.prisma.tag.count(),
    ]);

    return {
      data,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }

  // 🔥 GET ONE
  async findOne(id: number) {
    const tag = await this.prisma.tag.findUnique({
      where: { id },
    });

    if (!tag) {
      throw new NotFoundException('Tag not found');
    }

    return tag;
  }

  // 🔥 UPDATE
  async update(id: number, dto: UpdateTagDto) {
    await this.ensureExists(id);

    try {
      return await this.prisma.tag.update({
        where: { id },
        data: dto,
      });
    } catch {
      throw new ConflictException('Tag name or slug already exists');
    }
  }

  // 🔥 DELETE
  async remove(id: number) {
    await this.ensureExists(id);

    return this.prisma.tag.delete({
      where: { id },
    });
  }

  // 🔥 SEARCH (VERY USEFUL)
  async search(keyword: string) {
    return this.prisma.tag.findMany({
      where: {
        name: {
          contains: keyword,
        },
      },
      take: 20,
    });
  }

  // 🔥 INTERNAL CHECK
  private async ensureExists(id: number) {
    const tag = await this.prisma.tag.findUnique({
      where: { id },
    });

    if (!tag) {
      throw new NotFoundException('Tag not found');
    }

    return tag;
  }

  private slugify(text: string) {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
  }
}
