import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Application, ApplicationStatus } from './application.entity';

@Entity('application_events')
export class ApplicationEvent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'application_id' })
  applicationId!: number;

  @ManyToOne(() => Application, (application) => application.events, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'application_id' })
  application!: Application;

  @Column({ type: 'enum', enum: ApplicationStatus })
  status!: ApplicationStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}