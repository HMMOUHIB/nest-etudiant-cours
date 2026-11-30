import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CoursEtudiant } from './entities/cours-etudiant.entity';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';
import { Etudiant } from '../etudiant/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';

@Injectable()
export class CoursEtudiantService {
  constructor(
    @InjectRepository(CoursEtudiant)
    private readonly inscriptionRepository: Repository<CoursEtudiant>,
    @InjectRepository(Etudiant)
    private readonly etudiantRepository: Repository<Etudiant>,
    @InjectRepository(Cours)
    private readonly coursRepository: Repository<Cours>,
  ) {}

  // Inscrire un étudiant à un cours
  async inscrire(dto: CreateCoursEtudiantDto): Promise<CoursEtudiant> {
    const etudiant = await this.etudiantRepository.findOneBy({ id: dto.etudiantId });
    if (!etudiant) {
      throw new NotFoundException(`L'étudiant d'id ${dto.etudiantId} n'existe pas`);
    }
    const cours = await this.coursRepository.findOneBy({ id: dto.coursId });
    if (!cours) {
      throw new NotFoundException(`Le cours d'id ${dto.coursId} n'existe pas`);
    }

    const dejaInscrit = await this.inscriptionRepository.findOne({
      where: { etudiant: { id: etudiant.id }, cours: { id: cours.id } },
    });
    if (dejaInscrit) {
      throw new ConflictException(
        `L'étudiant ${etudiant.id} est déjà inscrit au cours ${cours.id}`,
      );
    }

    const inscription = this.inscriptionRepository.create({
      etudiant,
      cours,
      date: dto.date ?? new Date().toISOString().slice(0, 10),
    });
    return this.inscriptionRepository.save(inscription);
  }

  findAll(): Promise<CoursEtudiant[]> {
    return this.inscriptionRepository.find({
      relations: { etudiant: true, cours: true },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<CoursEtudiant> {
    const inscription = await this.inscriptionRepository.findOne({
      where: { id },
      relations: { etudiant: true, cours: true },
    });
    if (!inscription) {
      throw new NotFoundException(`L'inscription d'id ${id} n'existe pas`);
    }
    return inscription;
  }

  async updateDate(id: number, dto: UpdateCoursEtudiantDto): Promise<CoursEtudiant> {
    const inscription = await this.findOne(id);
    inscription.date = dto.date;
    return this.inscriptionRepository.save(inscription);
  }

  // Désinscrire (supprime la ligne de cours_etudiant)
  async remove(id: number): Promise<{ message: string }> {
    const result = await this.inscriptionRepository.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`L'inscription d'id ${id} n'existe pas`);
    }
    return { message: `Inscription ${id} supprimée` };
  }
}
