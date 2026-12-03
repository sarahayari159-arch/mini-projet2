import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SparePart } from './entities/spare-part.entity.js';
import { CreatePartDto } from './dto/create-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';

@Injectable()
export class PartsService {
  constructor(
    @InjectRepository(SparePart)
    private readonly partsRepository: Repository<SparePart>,
  ) {}

  // Ajouter une nouvelle pièce
  async create(createPartDto: CreatePartDto): Promise<SparePart> {
    const part = this.partsRepository.create(createPartDto);

    return await this.partsRepository.save(part);
  }

  // Récupérer toutes les pièces
  async findAll(): Promise<SparePart[]> {
    return await this.partsRepository.find();
  }

  // Modifier une pièce
  async update(
    id: number,
    updatePartDto: UpdatePartDto,
  ): Promise<SparePart> {
    const part = await this.partsRepository.findOne({
      where: { id },
    });

    if (!part) {
      throw new NotFoundException(
        `Pièce avec l'identifiant ${id} introuvable`,
      );
    }

    Object.assign(part, updatePartDto);

    return await this.partsRepository.save(part);
  }

  // Supprimer une pièce
  async remove(id: number): Promise<{ message: string }> {
    const part = await this.partsRepository.findOne({
      where: { id },
    });

    if (!part) {
      throw new NotFoundException(
        `Pièce avec l'identifiant ${id} introuvable`,
      );
    }

    await this.partsRepository.remove(part);

    return {
      message: 'Pièce supprimée avec succès',
    };
  }
  // Récupérer une pièce par son ID
    async findOne(id: number): Promise<SparePart> {
    const part = await this.partsRepository.findOne({
         where: { id },
    });

    if (!part) {
     throw new NotFoundException(
      `Pièce avec l'identifiant ${id} introuvable`,
    );
    }

  return part;
}

}
