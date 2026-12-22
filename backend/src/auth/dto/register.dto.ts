import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { UserRole } from '../../users/entities/user.entity';

export class RegisterDto {
  @ApiProperty({ example: 'test@example.com' })
  // Save "Test@Example.com " as "test@example.com"
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail()
  @MaxLength(255)
  email!: string;

  @ApiProperty({ example: 'Test@12345' })
  @IsString()
  @MinLength(8)
  @MaxLength(72) // bcrypt ignores anything after 72 bytes
  password!: string;

  @ApiProperty({ enum: ['candidate', 'employee'], required: false })
  @IsOptional()
  @IsIn([UserRole.CANDIDATE, UserRole.EMPLOYEE]) // nobody can register as admin
  role?: UserRole;
}