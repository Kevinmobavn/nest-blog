import { Module } from '@nestjs/common';
import { PostTagService } from './post-tags.service';
import { PostTagsController } from './post-tags.controller';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  controllers: [PostTagsController],
  providers: [PostTagService, PrismaService],
  exports: [PostTagService]
})
export class PostTagsModule {}