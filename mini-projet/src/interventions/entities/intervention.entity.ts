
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

  // Une intervention concerne un seul Device
  @ManyToOne(() => Device)
  @JoinColumn({ name: 'deviceId' })
  device: Device;

  // Une intervention est réalisée par un technicien
  @ManyToOne(() => User)
  @JoinColumn({ name: 'technicianId' })
  technician: User;

  // Une intervention peut utiliser plusieurs pièces
  @ManyToMany(() => SparePart)
  @JoinTable({
    name: 'intervention_spare_parts',
  })
  spareParts: SparePart[];
}
