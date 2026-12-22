import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Company } from '../companies/entities/company.entity';
import { Skill } from '../skills/entities/skill.entity';
import { CreateJobDto, ListJobsDto } from './dto/job.dto';
import { Job, JobStatus } from './entities/job.entity';

@Injectable()
export class JobsService {
  constructor(
    @InjectRepository(Job) private readonly jobs: Repository<Job>,
    @InjectRepository(Company) private readonly companies: Repository<Company>,
    @InjectRepository(Skill) private readonly skills: Repository<Skill>,
  ) {}

  // Search and filter active jobs, one page at a time
  async list(filters: ListJobsDto) {
    const {
      search, location, skill, workMode, employmentType, experience,
      page = 1, limit = 10,
    } = filters;

    const query = this.jobs
      .createQueryBuilder('job')
      .leftJoinAndSelect('job.company', 'company')
      .leftJoinAndSelect('job.skills', 'skill')
      .where('job.status = :status', { status: JobStatus.ACTIVE });

    // Add only the filters the user sent. ":name" values prevent SQL injection.
    if (search) {
      query.andWhere('(job.title LIKE :search OR company.name LIKE :search)', {
        search: `%${search}%`,
      });
    }
    if (location) {
      query.andWhere('job.location LIKE :location', { location: `%${location}%` });
    }
    if (workMode) query.andWhere('job.workMode = :workMode', { workMode });
    if (employmentType) {
      query.andWhere('job.employmentType = :employmentType', { employmentType });
    }
    if (experience !== undefined) {
      query.andWhere(
        'job.minExperience <= :experience AND (job.maxExperience IS NULL OR job.maxExperience >= :experience)',
        { experience },
      );
    }
    // A second join, so the result still lists all the job's skills
    if (skill) {
      query.innerJoin('job.skills', 'wanted', 'wanted.name = :skill', { skill });
    }

    const [items, total] = await query
      .orderBy('job.discoveredAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const job = await this.jobs.findOne({
      where: { id },
      relations: { company: true, skills: true },
    });
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  async create(dto: CreateJobDto) {
    if (dto.maxExperience !== undefined && dto.maxExperience < dto.minExperience) {
      throw new BadRequestException('maxExperience cannot be less than minExperience');
    }
    if (!(await this.companies.existsBy({ id: dto.companyId }))) {
      throw new NotFoundException('Company not found');
    }

    const skills = await this.findOrCreateSkills(dto.skills ?? []);

    try {
      const job = await this.jobs.save(
        this.jobs.create({
          ...dto,
          postedAt: dto.postedAt ? new Date(dto.postedAt) : null,
          lastVerifiedAt: new Date(),
          skills,
        }),
      );
      return this.findOne(job.id);
    } catch (error) {
      // apply_url is unique, so the same job can't be added twice
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === 'ER_DUP_ENTRY'
      ) {
        throw new ConflictException('A job with this apply URL already exists');
      }
      throw error;
    }
  }

  async expire(id: number) {
    await this.findOne(id);
    await this.jobs.update(id, { status: JobStatus.EXPIRED });
    return this.findOne(id);
  }

  // Turns ["React", "react"] into one saved skill
  private async findOrCreateSkills(names: string[]) {
    const unique = new Map<string, string>();
    for (const name of names.map((n) => n.trim()).filter(Boolean)) {
      unique.set(name.toLowerCase(), name);
    }

    const result: Skill[] = [];
    for (const name of unique.values()) {
      await this.skills.createQueryBuilder().insert().values({ name }).orIgnore().execute();
      result.push(await this.skills.findOneByOrFail({ name }));
    }
    return result;
  }
}