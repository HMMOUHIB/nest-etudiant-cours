import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtudiantModule } from './etudiant/etudiant.module';
import { CoursModule } from './cours/cours.module';
import { CoursEtudiantModule } from './cours-etudiant/cours-etudiant.module';

@Module({
  imports: [
    // Charge le fichier .env et rend ConfigService accessible partout
    ConfigModule.forRoot({ isGlobal: true }),

    // forRootAsync pour pouvoir injecter ConfigService
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: +config.get('DB_PORT'),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true, // crée / met à jour les tables automatiquement (dev uniquement)
      }),
    }),

    EtudiantModule,
    CoursModule,
    CoursEtudiantModule,
  ],
})
export class AppModule {}
