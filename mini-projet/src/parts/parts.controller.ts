import {Controller,Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe, UseGuards,} from '@nestjs/common';

import { PartsService } from './parts.service.js';
import { CreatePartDto } from './dto/create-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesEnum } from '../common/enums/role.enum.js';
// controller houni ya3mel routing mta3 les requêtes li jeyin men client
@Controller('parts')
// verfication mta3 l'authentification w l'autorisation mta3 les routes li houni
@UseGuards(JwtAuthGuard, RolesGuard)
export class PartsController {
  constructor(private readonly partsService: PartsService) {}

 // GET /parts : récupérer toutes les pièces
  @Get()
  async findAll() {
    return await this.partsService.findAll();
  }

  // POST /parts : ajouter une pièce
  @Post()
  @Roles(RolesEnum.ADMIN)
  async create(@Body() createPartDto: CreatePartDto) {
    return await this.partsService.create(createPartDto);
  }

  // PATCH /parts/:id : modifier une pièce
  @Patch(':id')
  @Roles(RolesEnum.ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePartDto: UpdatePartDto,
  ) {
    return await this.partsService.update(id, updatePartDto);
  }

  // DELETE /parts/:id : supprimer une pièce
  @Delete(':id')
  @Roles(RolesEnum.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.partsService.remove(id);
  }
// GET /parts/:id : récupérer une pièce par son ID
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
     return await this.partsService.findOne(id);
}
}
