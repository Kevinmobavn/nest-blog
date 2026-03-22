import {
  Controller,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { PostTagService } from './post-tags.service';
import { CreatePostTagDto } from '../dto/create-post-tag.dto';

@Controller('posts')
export class PostTagsController {
  constructor(private readonly postTagService: PostTagService) {}

  @Post(':postId/tags')
  create(
    @Param('postId', ParseIntPipe) postId: number,
    @Body() createPostTagDto: CreatePostTagDto,
  ) {
    return this.postTagService.create(postId, createPostTagDto);
  }

  @Delete(':postId/tags/:tagId')
  remove(
    @Param('postId', ParseIntPipe) postId: number,
    @Param('tagId', ParseIntPipe) tagId: number,
  ) {
    return this.postTagService.remove(postId, tagId);
  }
}
