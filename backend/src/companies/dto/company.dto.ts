import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, Max, MaxLength, Min } from 'class-validator';

const urlRules = { protocols: ['http', 'https'], require_protocol: true };

export class CreateCompanyDto {
  @ApiProperty({ example: 'Example Tech' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString() @IsNotEmpty() @MaxLength(150)
  name!: string;

  @ApiPropertyOptional({ example: 'https://example.com' })
  @IsOptional() @IsUrl(urlRules) @MaxLength(500)
  website?: string;

  @ApiPropertyOptional({ example: 'https://example.com/careers' })
  @IsOptional() @IsUrl(urlRules) @MaxLength(500)
  careersUrl?: string;

  @ApiPropertyOptional({ example: 'Bengaluru' })
  @IsOptional() @IsString() @MaxLength(100)
  location?: string;
}

// Return companies one page at a time
export class ListCompaniesDto {
  @ApiPropertyOptional({ default: 1 })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 10 })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(50)
  limit?: number;
}