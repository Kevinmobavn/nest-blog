import { Role } from '@prisma/client';

export class Users {
  id!: number;
  email!: string;
  password!: string;
  name?: string | null;
  role?: Role;
}
