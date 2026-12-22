import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UserProfile } from './entities/user-profile.entity';

const FIELDS = [
  'fullName', 'phone', 'city', 'state', 'headline',
  'experienceYears', 'preferredRole', 'preferredLocation',
] as const;

@Injectable()
export class ProfilesService {
  constructor(@InjectRepository(UserProfile) private readonly profiles: Repository<UserProfile>) {}

  async get(userId: number) {
    const profile =
      (await this.profiles.findOneBy({ userId })) ?? this.profiles.create({ userId });

    // Percentage of fields that have a value (0 years counts as filled)
    const filled = FIELDS.filter((f) => profile[f] != null && profile[f] !== '').length;
    return { ...profile, completion: Math.round((filled / FIELDS.length) * 100) };
  }

  async update(userId: number, dto: UpdateProfileDto) {
    const profile =
      (await this.profiles.findOneBy({ userId })) ?? this.profiles.create({ userId });

    Object.assign(profile, dto);
    await this.profiles.save(profile); // inserts the first time, updates after
    return this.get(userId);
  }
}