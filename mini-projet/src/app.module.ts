import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { PartsModule } from './parts/parts.module.js';
import { DevicesModule } from './devices/devices.module.js';
import { InterventionsModule } from './interventions/interventions.module.js';

// nassembliw les modules mta3 l app lkol (AuthModule, UsersModule, PartsModule, DevicesModule) 
// + TypeOrmModule li bch yconnecti l db
@Module({
  imports: [
    //forRootAsync bch ndefiniw lconfig mta3 l db (host, port, username, password, esm database)
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: '',
        database: 'reparation_db',
        autoLoadEntities: true,
        synchronize: true,
      }),
      // dataSourceFactory bch ninitializiw lconnection mta3 l db w n5arjou msg fel console ki tconnecti
      dataSourceFactory: async (options) => {
        const dataSource = new DataSource(options!);
        await dataSource.initialize();
        console.log('database connection te5dem w jawha mrigl!!!');
        return dataSource;
      },
    }),
    AuthModule,
    UsersModule,
    PartsModule,
    DevicesModule,
    InterventionsModule,
  ],
})
export class AppModule {}