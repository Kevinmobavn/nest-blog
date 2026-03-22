import { Injectable } from '@nestjs/common';
import { PrismaService } from './../prisma/prisma.service';

@Injectable()
export class CommentLikeService {
  constructor(private prisma: PrismaService) {}
  // toggle like: nếu đã like thì unlike, nếu chưa like thì like
  async toggleLike(commentId: number, userId: number) {
    const existing = await this.prisma.commentLike.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId,
        },
      },
    });

    if (existing) {
      // unlike
      await this.prisma.commentLike.delete({
        where: {
          userId_commentId: {
            userId,
            commentId,
          },
        },
      });

      return { liked: false };
    }

    // like
    await this.prisma.commentLike.create({
      data: {
        userId,
        commentId,
      },
    });

    return { liked: true };
  }
  // lấy tổng số like của một comment
  async countLikes(commentId: number) {
    return this.prisma.commentLike.count({
      where: { commentId },
    });
  }
}
