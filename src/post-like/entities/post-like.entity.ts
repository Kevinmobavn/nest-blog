//src/post-like/entities/post-like.entity.ts
import { User, Post } from '@prisma/client';
export class PostLike {
  userId!: User['id'];
  postId!: Post['id'];
  createdAt!: Date;
  updatedAt!: Date;
}
