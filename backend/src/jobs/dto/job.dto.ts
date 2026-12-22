import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsEnum, IsInt, IsISO8601, IsNotEmpty, IsOptional, IsString, IsUrl, Max, MaxLength, Min } from 'class-validator';
import { EmploymentType, WorkMode } from '../entities/job.entity';

export class CreateJobDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  companyId!: number;

  @ApiProperty({ example: 'React Developer' })
  @IsString() @IsNotEmpty() @MaxLength(200)
  title!: string;

  @ApiProperty({ example: 'Build web pages with React.' })
  @IsString() @IsNotEmpty() @MaxLength(10000)
  description!: string;

  @ApiProperty({ example: 'Bengaluru' })
  @IsString() @IsNotEmpty() @MaxLength(100)
  location!: string;

  @ApiProperty({ enum: WorkMode, example: 'hybrid' })
  @IsEnum(WorkMode)
  workMode!: WorkMode;

  @ApiProperty({ enum: EmploymentType, example: 'full-time' })
  @IsEnum(EmploymentType)
  employmentType!: EmploymentType;

  @ApiProperty({ example: 0 })
  @IsInt() @Min(0) @Max(50)
  minExperience!: number;

  @ApiPropertyOptional({ example: 2 })
  @IsOptional() @IsInt() @Min(0) @Max(50)
  maxExperience?: number;

  @ApiPropertyOptional()
  @IsOptional() @IsString() @MaxLength(100)
  salary?: string;

  @ApiProperty({ example: 'https://example.com/careers/react-developer' })
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true }) @MaxLength(500)
  applyUrl!: string;

  @ApiProperty({ example: 'Company career page' })
  @IsString() @IsNotEmpty() @MaxLength(100)
  source!: string;

  @ApiPropertyOptional({ example: '2026-12-20' })
  @IsOptional() @IsISO8601()
  postedAt?: string;

  @ApiPropertyOptional({ example: ['React', 'TypeScript'] })
  @IsOptional() @IsArray() @ArrayMaxSize(20) @IsString({ each: true }) @MaxLength(50, { each: true })
  skills?: string[];
}

export class ListJobsDto {
  @ApiPropertyOptional() @IsOptional() @IsString()
  search?: string;

  @ApiPropertyOptional() @IsOptional() @IsString()
  location?: string;

  @ApiPropertyOptional() @IsOptional() @IsString()
  skill?: string;

  @ApiPropertyOptional({ enum: WorkMode }) @IsOptional() @IsEnum(WorkMode)
  workMode?: WorkMode;

  @ApiPropertyOptional({ enum: EmploymentType }) @IsOptional() @IsEnum(EmploymentType)
  employmentType?: EmploymentType;

  @ApiPropertyOptional() @IsOptional() @Type(() => Number) @IsInt() @Min(0)
  experience?: number;

  @ApiPropertyOptional({ default: 1 }) @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 10 }) @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(50)
  limit?: number;
}