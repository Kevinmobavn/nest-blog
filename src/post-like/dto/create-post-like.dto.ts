//src/post-like/dto/create-post-like.dto.ts
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty } from 'class-validator';
export class CreatePostLikeDto {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  postId!: number;

  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  userId!: number;
}
