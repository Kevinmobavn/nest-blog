//src/comment-like/entities/comment-like.entity.ts
import { User, Comment } from '@prisma/client';
export class CommentLike {
  commentId!: Comment['id'];
  userId!: User['id'];
  createdAt!: Date;
  updatedAt!: Date;
  deletedAt?: Date;
}
