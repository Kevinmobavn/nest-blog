//posts.service.ts
import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from './../prisma/prisma.service';
@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  //can dang nhap voi user moi co the tao post, nen can userId trong createPostDto
  //tao post moi bang createPostDto va tra ve post vua tao
  //lấy authorId từ auth
  //xử lý relation tags
  async create(createPostDto: CreatePostDto, authorId: number) {
    const { tagIds, ...data } = createPostDto;

    return this.prisma.post.create({
      data: {
        ...data,
        authorId,

        tags: tagIds
          ? {
              create: tagIds.map((id) => ({
                tagId: id,
              })),
            }
          : undefined,
      },
    });
  }

  //lay tat ca post khong can dieu kien
  //lay them thong tin author chon ra khong lay paasword
  async findAll() {
    return this.prisma.post.findMany({
      include: {
        author: {
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
          },
        },
        category: true,
        tags: true,
      },
    });
  }
  //tim post bang id
  //lay them thong tin author, tags, category, comments, likes cua post do
  //lay them thong tin author chon ra khong lay paasword
  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
          },
        },
        tags: true,
        category: true,
        comments: true,
        likes: true,
      },
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }

  //cap nhat post bang id va updatePostDto
  async update(id: number, authorId: number, updatePostDto: UpdatePostDto) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    if (post.authorId !== authorId) {
      throw new ForbiddenException('You are not allowed to update this post');
    }
    return this.prisma.post.update({
      where: { id },
      data: updatePostDto,
    });
  }

  async remove(id: number, authorId: number) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    if (post.authorId !== authorId) {
      throw new ForbiddenException('You are not allowed to delete this post');
    }
    return this.prisma.post.delete({
      where: { id },
    });
  }
  //tim post bang slug
  async findBySlug(slug: string) {
    const post = await this.prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
          },
        },
        tags: true,
        category: true,
        comments: true,
        likes: true,
      },
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }
}
//tim post bang slug
