import {Controller,Get,Post,Delete,Body,Param,ParseIntPipe,  UseGuards,
} from '@nestjs/common';

import { DevicesService } from './devices.service.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesEnum } from '../common/enums/role.enum.js';
// controller houni ya3mel routing mta3 les requêtes li jeyin men client
@Controller('devices')
// verfication mta3 l'authentification w l'autorisation mta3 les routes li houni
@UseGuards(JwtAuthGuard, RolesGuard)
export class DevicesController {
  constructor(
    private readonly devicesService: DevicesService,
  ) {}

  // GET /devices : récupérer tous les appareils
  @Get()
  async findAll() {
    return await this.devicesService.findAll();
  }

  // POST /devices : enregistrer un appareil
  @Post()
  async create(@Body() createDeviceDto: CreateDeviceDto) {
    return await this.devicesService.create(createDeviceDto);
  }

  // DELETE /devices/:id : supprimer un appareil
  @Delete(':id')
  @Roles(RolesEnum.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.devicesService.remove(id);
  }
}
