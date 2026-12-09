
import {
  Controller,
  Post,
  UseGuards,
  Body,
  Req,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesEnum } from '../common/enums/role.enum.js';
import { CreateInterventionDto } from './dto/create-intervention.dto.js';
import { InterventionsService } from './interventions.service.js';

import type { Request } from 'express';

interface RequestWithUser extends Request {
  user: {
    id: number;
    role: RolesEnum;
  };
}

@Controller('interventions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InterventionsController {
  constructor(
    private readonly interventionsService: InterventionsService,
  ) {}

  @Post()
  @Roles(RolesEnum.TECH)
  create(
    @Body() createInterventionDto: CreateInterventionDto,
    @Req() req: RequestWithUser,
  ) {
    return this.interventionsService.create(
      createInterventionDto,
      req.user.id,
    );
  }
}
