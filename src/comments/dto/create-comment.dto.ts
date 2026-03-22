import {
  IsString,
  IsOptional,
  IsInt,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCommentDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(5000)
  content!: string;

  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  postId!: number;

  @IsOptional()
  @IsInt()
  @Type(() => Number)
  parentId?: number;
}
