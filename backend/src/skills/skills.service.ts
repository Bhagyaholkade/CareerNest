import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Skill } from './entities/skill.entity';
import { UserSkill } from './entities/user-skill.entity';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill) private readonly skills: Repository<Skill>,
    @InjectRepository(UserSkill) private readonly userSkills: Repository<UserSkill>,
  ) {}

  search(text = '') {
    return this.skills.find({ where: { name: Like(`%${text}%`) }, order: { name: 'ASC' }, take: 20 });
  }

  async mine(userId: number) {
    const rows = await this.userSkills.find({ where: { userId }, relations: { skill: true } });
    return rows.map((row) => row.skill);
  }

  async add(userId: number, name: string) {
    // Create the skill if it's new; "react" and "React" count as the same
    await this.skills.createQueryBuilder().insert().values({ name }).orIgnore().execute();
    const skill = await this.skills.findOneByOrFail({ name });

    // Link it to the user; adding it twice does nothing
    await this.userSkills.createQueryBuilder().insert()
      .values({ userId, skillId: skill.id }).orIgnore().execute();
    return this.mine(userId);
  }

  async remove(userId: number, skillId: number) {
    await this.userSkills.delete({ userId, skillId });
  }
}