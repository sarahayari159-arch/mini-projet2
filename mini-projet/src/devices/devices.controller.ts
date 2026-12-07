import {Controller,Get,Post,Delete,Body,Param,ParseIntPipe,} from '@nestjs/common';

import { DevicesService } from './devices.service.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';

@Controller('devices')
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
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.devicesService.remove(id);
  }
}
