// src/profiles/dto/create-profile.dto.ts
import { IsOptional, IsString, IsInt } from 'class-validator';

export class CreateProfileDto {
  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsString()
  website?: string;

  @IsInt()
  userId!: number;
}
