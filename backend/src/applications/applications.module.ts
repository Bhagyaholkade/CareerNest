import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Job } from '../jobs/entities/job.entity';
import { ApplicationsController } from './applications.controller';
import { ApplicationsService } from './applications.service';
import { ApplicationEvent } from './entities/application-event.entity';
import { Application } from './entities/application.entity';
import { SavedJob } from './entities/saved-job.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Application, ApplicationEvent, SavedJob, Job])],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
})
export class ApplicationsModule {}