import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Job } from '../jobs/entities/job.entity';
import { UpdateApplicationDto } from './dto/application.dto';
import { ApplicationEvent } from './entities/application-event.entity';
import { Application, ApplicationStatus } from './entities/application.entity';
import { SavedJob } from './entities/saved-job.entity';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application) private readonly applications: Repository<Application>,
    @InjectRepository(SavedJob) private readonly savedJobs: Repository<SavedJob>,
    @InjectRepository(Job) private readonly jobs: Repository<Job>,
  ) {}

  async saveJob(userId: number, jobId: number) {
    await this.checkJob(jobId);
    // Saving the same job twice does nothing
    await this.savedJobs.createQueryBuilder().insert().values({ userId, jobId }).orIgnore().execute();
  }

  async unsaveJob(userId: number, jobId: number) {
    await this.savedJobs.delete({ userId, jobId });
  }

  listSaved(userId: number) {
    return this.savedJobs.find({
      where: { userId },
      relations: { job: { company: true } },
      order: { createdAt: 'DESC' },
    });
  }

  async create(userId: number, jobId: number) {
    await this.checkJob(jobId);
    try {
      // Transaction: save both rows, or neither
      const id = await this.applications.manager.transaction(async (manager) => {
        const application = await manager.save(Application, {
          userId, jobId, status: ApplicationStatus.APPLIED,
        });
        await manager.save(ApplicationEvent, {
          applicationId: application.id, status: application.status,
        });
        return application.id;
      });
      return this.findOne(userId, id);
    } catch (error) {
      if (error instanceof QueryFailedError && (error.driverError as { code?: string }).code === 'ER_DUP_ENTRY') {
        throw new ConflictException('You are already tracking this job');
      }
      throw error;
    }
  }

  list(userId: number) {
    return this.applications.find({
      where: { userId },
      relations: { job: { company: true } },
      order: { updatedAt: 'DESC' },
    });
  }

  async findOne(userId: number, id: number) {
    // userId in the condition stops people reading others' applications
    const application = await this.applications.findOne({
      where: { id, userId },
      relations: { job: { company: true }, events: true },
      order: { events: { id: 'ASC' } },
    });
    if (!application) throw new NotFoundException('Application not found');
    return application;
  }

  async update(userId: number, id: number, dto: UpdateApplicationDto) {
    const application = await this.applications.findOneBy({ id, userId });
    if (!application) throw new NotFoundException('Application not found');

    const statusChanged = !!dto.status && dto.status !== application.status;
    if (dto.status) application.status = dto.status;
    if (dto.notes !== undefined) application.notes = dto.notes;
    if (dto.interviewAt !== undefined) {
      application.interviewAt = dto.interviewAt ? new Date(dto.interviewAt) : null;
    }

    await this.applications.manager.transaction(async (manager) => {
      await manager.save(application);
      if (statusChanged) {
        await manager.save(ApplicationEvent, { applicationId: id, status: application.status });
      }
    });
    return this.findOne(userId, id);
  }

  private async checkJob(id: number) {
    if (!(await this.jobs.existsBy({ id }))) throw new NotFoundException('Job not found');
  }
}