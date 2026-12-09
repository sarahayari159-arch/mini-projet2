
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';

import { DataSource } from 'typeorm';

import { Intervention } from './entities/intervention.entity.js';
import { Device } from '../devices/entities/device.entity.js';
import { User } from '../users/entities/user.entity.js';
import { SparePart } from '../parts/entities/spare-part.entity.js';

import { DeviceStatus } from '../devices/enums/device-status.enum.js';
import { RolesEnum } from '../common/enums/role.enum.js';
import { CreateInterventionDto } from './dto/create-intervention.dto.js';

@Injectable()
export class InterventionsService {
  constructor(
    private readonly dataSource: DataSource,
  ) {}

  async create(
    createInterventionDto: CreateInterventionDto,
    technicianId: number,
  ): Promise<Intervention> {

    return this.dataSource.transaction(async (manager) => {

      // 1. Vérifier le technicien
      const technician = await manager.findOne(User, {
        where: { id: technicianId },
      });

      if (!technician) {
        throw new NotFoundException('Technicien introuvable');
      }

      if (technician.role !== RolesEnum.TECH) {
        throw new ForbiddenException(
          'Seul un technicien peut créer une intervention',
        );
      }

      // 2. Vérifier le device et le verrouiller
      const device = await manager.findOne(Device, {
        where: { id: createInterventionDto.deviceId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!device) {
        throw new NotFoundException('Appareil introuvable');
      }

      // 3. Récupérer et verrouiller les pièces demandées
      const spareParts = await manager
        .createQueryBuilder(SparePart, 'part')
        .where('part.id IN (:...ids)', {
          ids: createInterventionDto.sparePartIds,
        })
        .setLock('pessimistic_write')
        .getMany();

      if (spareParts.length !== createInterventionDto.sparePartIds.length) {
        throw new NotFoundException(
          'Une ou plusieurs pièces sont introuvables',
        );
      }

      // 4. Vérifier le stock
      for (const part of spareParts) {
        if (part.stock < 1) {
          throw new BadRequestException(
            `Stock insuffisant pour la pièce ${part.name}`,
          );
        }
      }

      // 5. Décrémenter le stock
      for (const part of spareParts) {
        part.stock -= 1;
        await manager.save(SparePart, part);
      }

      // 6. Modifier le statut du device
      device.status = DeviceStatus.REPAIRING;
      await manager.save(Device, device);

      // 7. Créer l'intervention
      const intervention = manager.create(Intervention, {
        description: createInterventionDto.description,
        device,
        technician,
        spareParts,
      });

      return await manager.save(Intervention, intervention);
    });
  }
}
