import { ApiProperty } from '@nestjs/swagger';
import { PostTag } from './../../post-tag/entities/post-tag.entity';

export class Tag {
  @ApiProperty()
  id!: number;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  slug!: string;

  @ApiProperty({ type: [PostTag], required: false })
  posts?: PostTag[];
}
