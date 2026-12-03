import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PartsModule } from './parts/parts.module.js';
import { DevicesModule } from './devices/devices.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'reparation_db',
      autoLoadEntities: true,
      synchronize: true,
    }),

    PartsModule,
    DevicesModule
  ],
})
export class AppModule {}