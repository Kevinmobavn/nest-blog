import { Injectable } from '@nestjs/common';
import { PrismaService } from './../prisma/prisma.service';

@Injectable()
export class PostLikeService {
  constructor(private prisma: PrismaService) {}

  // toggle like: nếu đã like thì unlike, nếu chưa like thì like
  async toggleLike(postId: number, userId: number) {
    const existing = await this.prisma.postLike.findUnique({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });

    if (existing) {
      // unlike
      await this.prisma.postLike.delete({
        where: {
          userId_postId: {
            userId,
            postId,
          },
        },
      });

      return { liked: false };
    }

    // like
    await this.prisma.postLike.create({
      data: {
        userId,
        postId,
      },
    });

    return { liked: true };
  }

  // lấy tổng số like của một bài viết
  async countLikes(postId: number) {
    return this.prisma.postLike.count({
      where: { postId },
    });
  }
}
