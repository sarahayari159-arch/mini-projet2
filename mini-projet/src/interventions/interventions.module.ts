
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Intervention } from './entities/intervention.entity.js';
import { Device } from '../devices/entities/device.entity.js';
import { User } from '../users/entities/user.entity.js';
import { SparePart } from '../parts/entities/spare-part.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Intervention,
      Device,
      User,
      SparePart,
    ]),
  ],
})
export class InterventionsModule {}
