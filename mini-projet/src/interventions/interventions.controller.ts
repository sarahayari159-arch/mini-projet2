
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

  @Post()
  @Roles(RolesEnum.TECH)
  create(
    @Body() createInterventionDto: CreateInterventionDto,
    @Req() req: RequestWithUser,
  ) {
    // Le service sera connecté à cette méthode dans le Commit 4.
    return {
      message: 'Intervention controller configured',
      technicianId: req.user.id,
      data: createInterventionDto,
    };
  }
}
