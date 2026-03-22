import { ApiProperty } from '@nestjs/swagger';

export class PostTag {
  @ApiProperty()
  postId: number;

  @ApiProperty()
  tagId: number;
}
