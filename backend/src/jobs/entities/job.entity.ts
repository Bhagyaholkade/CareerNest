import { Column, CreateDateColumn, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Company } from '../../companies/entities/company.entity';
import { Skill } from '../../skills/entities/skill.entity';

export enum WorkMode { REMOTE = 'remote', HYBRID = 'hybrid', OFFICE = 'office' }
export enum EmploymentType { FULL_TIME = 'full-time', INTERNSHIP = 'internship', CONTRACT = 'contract' }
export enum JobStatus { ACTIVE = 'active', EXPIRED = 'expired' }

@Entity('jobs')
@Index(['status', 'discoveredAt']) // speeds up the main job list
export class Job {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'company_id' })
  companyId!: number;

  @ManyToOne(() => Company, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'company_id' })
  company!: Company;

  @Column({ length: 200 })
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ length: 100 })
  location!: string;

  @Column({ name: 'work_mode', type: 'enum', enum: WorkMode })
  workMode!: WorkMode;

  @Column({ name: 'employment_type', type: 'enum', enum: EmploymentType })
  employmentType!: EmploymentType;

  @Column({ name: 'min_experience', default: 0 })
  minExperience!: number;

  @Column({ name: 'max_experience', type: 'int', nullable: true })
  maxExperience!: number | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  salary!: string | null;

  @Column({ name: 'apply_url', length: 500, unique: true })
  applyUrl!: string;

  @Column({ length: 100 })
  source!: string;

  @Column({ type: 'enum', enum: JobStatus, default: JobStatus.ACTIVE })
  status!: JobStatus;

  @Column({ name: 'posted_at', type: 'datetime', nullable: true })
  postedAt!: Date | null;

  @CreateDateColumn({ name: 'discovered_at' })
  discoveredAt!: Date;

  @Column({ name: 'last_verified_at', type: 'datetime' })
  lastVerifiedAt!: Date;

  @ManyToMany(() => Skill)
  @JoinTable({ name: 'job_skills', joinColumn: { name: 'job_id' }, inverseJoinColumn: { name: 'skill_id' } })
  skills!: Skill[];
}