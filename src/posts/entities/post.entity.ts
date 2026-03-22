import { Category, Comment, PostTag, User } from '@prisma/client';

// post.entity.ts
export class Post {
  id!: number;
  title!: string;
  content!: string;
  slug!: string;
  thumbnail?: string;
  authorId!: number;
  Author?: User;
  createdAt!: Date;
  updatedAt!: Date;
  published!: boolean;
  tags?: PostTag[];
  category?: Category;
  comments?: Comment[];
  likes?: any[];
}
