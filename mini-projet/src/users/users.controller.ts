import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesEnum } from '../common/enums/role.enum.js';
import type { Request } from 'express';
import { Body, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';

interface RequestWithUser extends Request {
  user: {
    id: number;
    role: RolesEnum;
  };
}

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @Roles(RolesEnum.ADMIN)
  getProfile(@Req() req: RequestWithUser) {
    return this.usersService.findById(req.user.id);
  }

  @Post()
  @Roles(RolesEnum.ADMIN)
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createByAdmin(createUserDto);
  }
}
