import { IsArray, IsInt, ArrayNotEmpty } from 'class-validator';

export class CreatePostTagDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  tagIds: number[];
}
