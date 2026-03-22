//src/comments/entities/comment.entity.ts
import { User, Post, CommentLike } from '@prisma/client';
export class Comment {
  id!: number;
  content!: string;
  authorId!: number;
  author?: User;
  postId!: number;
  post?: Post;
  parentId?: number;
  parent?: Comment;
  replies?: Comment[];
  createdAt!: Date;
  updatedAt!: Date;
  likes?: CommentLike[];
  deletedAt?: Date;
}
