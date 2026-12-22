import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('user_profiles')
export class UserProfile {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'user_id', unique: true })
  userId!: number;

  // One user has one profile
  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({ name: 'full_name', type: 'varchar', length: 150, nullable: true })
  fullName!: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  city!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  state!: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  headline!: string | null;

  @Column({ name: 'experience_years', type: 'int', nullable: true })
  experienceYears!: number | null;

  @Column({ name: 'preferred_role', type: 'varchar', length: 100, nullable: true })
  preferredRole!: string | null;

  @Column({ name: 'preferred_location', type: 'varchar', length: 100, nullable: true })
  preferredLocation!: string | null;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}