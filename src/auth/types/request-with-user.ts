// src/auth/types/request-with-user.ts
import { Request } from 'express';
import { Users } from '../../users/entities/user.entity';

export interface RequestWithUser extends Request {
  user: Users;
}
