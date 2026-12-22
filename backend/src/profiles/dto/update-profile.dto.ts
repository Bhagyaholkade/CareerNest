import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({ example: 'Test User' })
  @IsOptional() @IsString() @MaxLength(150)
  fullName?: string;

  @ApiPropertyOptional({ example: '9876543210' })
  @IsOptional() @IsString() @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional({ example: 'Bengaluru' })
  @IsOptional() @IsString() @MaxLength(100)
  city?: string;

  @ApiPropertyOptional({ example: 'Karnataka' })
  @IsOptional() @IsString() @MaxLength(100)
  state?: string;

  @ApiPropertyOptional({ example: 'Full Stack Developer' })
  @IsOptional() @IsString() @MaxLength(200)
  headline?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional() @IsInt() @Min(0) @Max(50)
  experienceYears?: number;

  @ApiPropertyOptional({ example: 'Full Stack Developer' })
  @IsOptional() @IsString() @MaxLength(100)
  preferredRole?: string;

  @ApiPropertyOptional({ example: 'Bengaluru' })
  @IsOptional() @IsString() @MaxLength(100)
  preferredLocation?: string;
}