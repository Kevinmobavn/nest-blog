import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePostTagDto } from './../dto/create-post-tag.dto';

@Injectable()
export class PostTagService {
  constructor(private prisma: PrismaService) {}

  async create(postId: number, createPostTagDto: CreatePostTagDto) {
    const data = createPostTagDto.tagIds.map((tagId) => ({
      postId,
      tagId,
    }));

    return this.prisma.postTag.createMany({
      data,
      skipDuplicates: true,
    });
  }

  async remove(postId: number, tagId: number) {
    return this.prisma.postTag.delete({
      where: {
        postId_tagId: { postId, tagId },
      },
    });
  }
}