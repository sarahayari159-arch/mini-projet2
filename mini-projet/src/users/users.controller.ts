import {
  Controller,
  Get,
  UseGuards,
  Req,
  Body,
  Post,
  Patch,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { UsersService } from './users.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesEnum } from '../common/enums/role.enum.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserRoleDto } from './dto/update-user-role.dto.js';
import type { Request } from 'express';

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

  // admin only endpoint // ychouf biha lprofil mte3ou
  @Get('profile')
  @Roles(RolesEnum.ADMIN)
  getProfile(@Req() req: RequestWithUser) {
    return this.usersService.findById(req.user.id);
  }

  // admin only endpoint // t affichi lusers lkol 
  @Get()
  @Roles(RolesEnum.ADMIN)
  getAllUsers() {
    return this.usersService.findAll();
  }

  // admin only endpoint // l admin ycreati user
  @Post()
  @Roles(RolesEnum.ADMIN)
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createByAdmin(createUserDto);
  }

  // admin only endpoint // l admin ybadl role mta3 user
  @Patch(':id/role')
  @Roles(RolesEnum.ADMIN)
  updateRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserRoleDto: UpdateUserRoleDto,
  ) {
    return this.usersService.updateRole(id, updateUserRoleDto.role);
  }
}