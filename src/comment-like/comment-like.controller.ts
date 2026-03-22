import { Controller, Post, Param, Req, UseGuards } from '@nestjs/common';
import { CommentLikeService } from './comment-like.service';
import { Request as ExpressRequest } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

interface RequestWithUser extends ExpressRequest {
  user: { id: number };
}
@Controller('comments')
export class CommentLikeController {
  constructor(private readonly commentLikeService: CommentLikeService) {}

  @Post(':commentId/like')
  @UseGuards(JwtAuthGuard)
  toggleLike(
    @Param('commentId') commentId: string,
    @Req() req: RequestWithUser,
  ) {
    const userId = req.user.id; // lấy từ JWT
    return this.commentLikeService.toggleLike(+commentId, userId);
  }
}
