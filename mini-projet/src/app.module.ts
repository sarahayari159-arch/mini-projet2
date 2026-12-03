  import { Module } from '@nestjs/common';
  import { AppController } from './app.controller.js';
  import { AppService } from './app.service.js';
  import { TypeOrmModule } from '@nestjs/typeorm';
  import { DataSource } from 'typeorm';
  import { AuthModule } from './auth/auth.module.js';
  import { UsersModule } from './users/users.module.js';

  @Module({
    imports: [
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
        dataSourceFactory: async (options) => {
          const dataSource = new DataSource(options!);
          await dataSource.initialize();
          console.log('database connection te5dem w jawha mrigl!!!');
          return dataSource;
        },
      }),
      AuthModule,
      UsersModule,
    ],
  })
  export class AppModule {}