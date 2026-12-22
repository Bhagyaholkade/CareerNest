import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsISO8601, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApplicationStatus } from '../entities/application.entity';

export class CreateApplicationDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  jobId!: number;
}

export class UpdateApplicationDto {
  @ApiPropertyOptional({ enum: ApplicationStatus, example: 'interview' })
  @IsOptional() @IsEnum(ApplicationStatus)
  status?: ApplicationStatus;

  @ApiPropertyOptional({ example: 'HR will call on Monday' })
  @IsOptional() @IsString() @MaxLength(2000)
  notes?: string;

  @ApiPropertyOptional({ example: '2026-12-28T10:00:00+05:30' })
  @IsOptional() @IsISO8601()
  interviewAt?: string;
}