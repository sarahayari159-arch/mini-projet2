import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Device } from '../../devices/entities/device.entity.js';
import { User } from '../../users/entities/user.entity.js';
import { SparePart } from '../../parts/entities/spare-part.entity.js';

@Entity('interventions')
export class Intervention {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  description: string;

  @CreateDateColumn()
  date: Date;

  @ManyToOne(() => Device)
  @JoinColumn({ name: 'deviceId' })
  device: Relation<Device>;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'technicianId' })
  technician: Relation<User>;

  @ManyToMany(() => SparePart)
  @JoinTable({ name: 'intervention_spare_parts' })
  spareParts: Relation<SparePart[]>;
}
