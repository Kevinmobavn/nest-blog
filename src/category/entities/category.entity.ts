//category.entity.ts
import { Post } from './../../posts/entities/post.entity';
export class Category {
  id!: number;
  name!: string;
  slug!: string;
  Posts!: Post[];
}
