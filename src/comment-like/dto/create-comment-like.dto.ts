//src/comment-like/dto/create-comment-like.dto.ts
import { IsInt, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCommentLikeDto {
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  commentId!: number;

  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  userId!: number;
}
