import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';

import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { RolesEnum } from '../common/enums/role.enum.js';

/** @injectable t5ali nestjs y gerilek lcreation mta3 l instance service fi classet o5rin*/

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  
  
  async register(registerDto: RegisterDto) {
    // nchoufou ken l email mawjoud fi db walé 
    // ken mawjoud requete traj3lna 409 == conflict exception
    const existingUser = await this.usersService.findByEmail(
      registerDto.email,
    );

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10); 
    const user = await this.usersService.create({
      username: registerDto.username,
      email: registerDto.email,
      // l password mta3 l user ma ykounch plain text fi db ==> hashed b bcrypt
      // (matnajmch ta3mlou decryptage)
      password: hashedPassword,
      // par defaut l user ki ya3ml compte role mte3ou tech
      role: RolesEnum.TECH,
    });

    return {
      message: 'User registered successfully',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  }

async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);

  /* puisque lmdp hashed nsta3mlou lmethode mta3 bcrypt li tcomparlina lmdp li fi requete
  bel mdp lhashed li fi db (tsta3ml nafs salt li t hasha bih lmdp ) */ 
    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
        throw new UnauthorizedException('Invalid credentials');
    }
    
    
    const payload = {
        sub: user.id,
        role: user.role
    };

    return {
        access_token: await this.jwtService.signAsync(payload),
    };
    }
}