// src/prisma/prisma.module.ts
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PostTagService } from 'src/post-tag/entities/post-tags.service';

@Global()
@Module({
  providers: [PostTagService, PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
