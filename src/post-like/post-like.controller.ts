import { Controller, Post, Param, Req, UseGuards } from '@nestjs/common';
import { PostLikeService } from './post-like.service';
import { Request as ExpressRequest } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

interface RequestWithUser extends ExpressRequest {
  user: { id: number };
}

@Controller('posts')
export class PostLikeController {
  constructor(private readonly postLikeService: PostLikeService) {}

  @Post(':postId/like')
  @UseGuards(JwtAuthGuard)
  toggleLike(@Param('postId') postId: string, @Req() req: RequestWithUser) {
    const userId = req.user.id; // lấy từ JWT
    return this.postLikeService.toggleLike(+postId, userId);
  }
}
