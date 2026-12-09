import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto.js';
import { RolesEnum } from '../common/enums/role.enum.js';

import { User } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  
  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
    });
  }

  
  async findById(id: number): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
    });
  }

  // nsta3mlouha fi authservice fil methode register bch nsaviw l user fi db
  async create(userData: Partial<User>): Promise<User> {
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }

  // nsta3mlouha fi users.controller bch t affichi lusers lkol
  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }
  
 // nsta3mlouha fi users.controller bch l admin ycreati user 
 // w fiha nafs logique mta3 register fi authservice
  async createByAdmin(userData: CreateUserDto): Promise<User> {
  const existingUser = await this.findByEmail(userData.email);

  if (existingUser) {
    throw new ConflictException('Email already exists');
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);

  return this.create({
    ...userData,
    password: hashedPassword,
  });
}
  // nsta3mlouha fi users.controller bch l admin ybadl role mta3 user
  async updateRole(id: number, role: RolesEnum): Promise<User> {
  const user = await this.findById(id);

  if (!user) {
    throw new NotFoundException('User not found');
  }

  user.role = role;

  return this.userRepository.save(user);
}
}