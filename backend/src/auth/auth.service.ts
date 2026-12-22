import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { QueryFailedError, Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  // The repository reads and writes the users table
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  async register(dto: RegisterDto) {
    // Turn the password into a hash that can't be reversed
    const passwordHash = await bcrypt.hash(dto.password, 12);

    try {
      const user = await this.users.save(
        this.users.create({ email: dto.email, passwordHash, role: dto.role }),
      );

      // Return only safe fields, never the hash
      return { id: user.id, email: user.email, role: user.role };
    } catch (error) {
      // MySQL rejects a repeated email because the column is unique
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === 'ER_DUP_ENTRY'
      ) {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }
}