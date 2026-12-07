import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Device } from './entities/device.entity.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';

@Injectable()
export class DevicesService {
  constructor(
    @InjectRepository(Device)
    private readonly devicesRepository: Repository<Device>,
  ) {}

  // Ajouter un nouvel appareil
  async create(createDeviceDto: CreateDeviceDto): Promise<Device> {
    const device = this.devicesRepository.create(createDeviceDto);

    return await this.devicesRepository.save(device);
  }

  // Récupérer tous les appareils
  async findAll(): Promise<Device[]> {
    return await this.devicesRepository.find();
  }

  // Supprimer un appareil par son ID
  async remove(id: number): Promise<{ message: string }> {
    const device = await this.devicesRepository.findOne({
      where: { id },
    });

    if (!device) {
      throw new NotFoundException(
        `Appareil avec l'identifiant ${id} introuvable`,
      );
    }

    await this.devicesRepository.remove(device);

    return {
      message: 'Appareil supprimé avec succès',
    };
  }
}
