import {Controller,Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,} from '@nestjs/common';

import { PartsService } from './parts.service.js';
import { CreatePartDto } from './dto/create-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';
@Controller('parts')
export class PartsController {
  constructor(private readonly partsService: PartsService) {}

 // GET /parts : récupérer toutes les pièces
  @Get()
  async findAll() {
    return await this.partsService.findAll();
  }

  // POST /parts : ajouter une pièce
  @Post()
  async create(@Body() createPartDto: CreatePartDto) {
    return await this.partsService.create(createPartDto);
  }

  // PATCH /parts/:id : modifier une pièce
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePartDto: UpdatePartDto,
  ) {
    return await this.partsService.update(id, updatePartDto);
  }

  // DELETE /parts/:id : supprimer une pièce
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.partsService.remove(id);
  }
// GET /parts/:id : récupérer une pièce par son ID
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
     return await this.partsService.findOne(id);
}
}
