import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursEtudiant } from './entities/cours-etudiant.entity';
import { Etudiant } from '../etudiant/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';
import { CoursEtudiantService } from './cours-etudiant.service';
import { CoursEtudiantController } from './cours-etudiant.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CoursEtudiant, Etudiant, Cours])],
  controllers: [CoursEtudiantController],
  providers: [CoursEtudiantService],
})
export class CoursEtudiantModule {}
