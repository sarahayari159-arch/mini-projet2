import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { RolesEnum } from '../../common/enums/role.enum.js';
import { Intervention } from '../../interventions/entities/intervention.entity.js';
//import { bcrypt } from 'bcryptjs';
import { CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: RolesEnum,
    default: RolesEnum.TECH,
  })
  role: RolesEnum;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;


@OneToMany(
  () => Intervention,
  (intervention) => intervention.technician,
)
interventions: Intervention[];
}