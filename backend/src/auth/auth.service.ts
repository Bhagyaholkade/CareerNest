import { ConflictException, Injectable, UnauthorizedException  } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { QueryFailedError, Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  // The repository reads and writes the users table
   constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly jwt: JwtService,
  ) {}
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

    async login(dto: LoginDto) {
    // passwordHash is hidden by default, so ask for it here
    const user = await this.users.findOne({
      where: { email: dto.email },
      select: { id: true, email: true, role: true, passwordHash: true },
    });

    // Same message for both cases, so nobody can discover which emails exist
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
    return { accessToken };
  }
}