import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

import { DeviceStatus } from '../enums/device-status.enum.js';
import { DeviceGrade } from '../enums/device-grade.enum.js';
// import { Intervention } from '../../interventions/entities/intervention.entity';
// create entity mta3 device li houni ya3mel mapping mta3 table mta3 devices fi database
@Entity('devices')
export class Device {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  serialNumber: string;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column({
    type: 'enum',
    enum: DeviceStatus,
    default: DeviceStatus.PENDING,
  })
  status: DeviceStatus;

  @Column({
    type: 'enum',
    enum: DeviceGrade,
    default: DeviceGrade.NONE,
  })
  grade: DeviceGrade;

//   @OneToMany(
//     () => Intervention,
//     (intervention) => intervention.device,
//   )
//   interventions: Intervention[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
