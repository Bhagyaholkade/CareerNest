import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from 'typeorm';
import { Job } from '../../jobs/entities/job.entity';
import { User } from '../../users/entities/user.entity';
import { ApplicationEvent } from './application-event.entity';

export enum ApplicationStatus {
  SAVED = 'saved',
  APPLIED = 'applied',
  ASSESSMENT = 'assessment',
  INTERVIEW = 'interview',
  SELECTED = 'selected',
  REJECTED = 'rejected',
  WITHDRAWN = 'withdrawn',
  OFFER_RECEIVED = 'offer-received',
}

@Entity('applications')
@Unique(['userId', 'jobId']) // one record per user and job
export class Application {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'user_id' })
  userId!: number;

  @Column({ name: 'job_id' })
  jobId!: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @ManyToOne(() => Job, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'job_id' })
  job!: Job;

  @Column({ type: 'enum', enum: ApplicationStatus, default: ApplicationStatus.APPLIED })
  status!: ApplicationStatus;

  @Column({ type: 'text', nullable: true })
  notes!: string | null;

  @Column({ name: 'interview_at', type: 'datetime', nullable: true })
  interviewAt!: Date | null;

  @OneToMany(() => ApplicationEvent, (event) => event.application)
  events!: ApplicationEvent[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}