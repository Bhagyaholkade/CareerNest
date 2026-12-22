import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class AddSkillDto {
  @ApiProperty({ example: 'React' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString() @IsNotEmpty() @MaxLength(50)
  name!: string;
}

export class SearchSkillsDto {
  @ApiPropertyOptional({ example: 'rea' })
  @IsOptional() @IsString() @MaxLength(50)
  search?: string;
}