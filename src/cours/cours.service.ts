import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from './entities/cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private readonly coursRepository: Repository<Cours>,
  ) {}

  create(dto: CreateCoursDto): Promise<Cours> {
    return this.coursRepository.save(dto);
  }

  findAll(): Promise<Cours[]> {
    return this.coursRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Cours> {
    const cours = await this.coursRepository.findOne({
      where: { id },
      relations: { inscriptions: { etudiant: true } },
    });
    if (!cours) {
      throw new NotFoundException(`Le cours d'id ${id} n'existe pas`);
    }
    return cours;
  }

  async update(id: number, dto: UpdateCoursDto): Promise<Cours> {
    const cours = await this.coursRepository.preload({ id, ...dto });
    if (!cours) {
      throw new NotFoundException(`Le cours d'id ${id} n'existe pas`);
    }
    return this.coursRepository.save(cours);
  }

  async remove(id: number): Promise<{ message: string }> {
    const result = await this.coursRepository.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`Le cours d'id ${id} n'existe pas`);
    }
    return { message: `Cours ${id} supprimé` };
  }

  // Liste des étudiants inscrits à un cours (avec la date d'inscription)
  async findEtudiants(id: number) {
    const cours = await this.findOne(id);
    return cours.inscriptions.map((inscription) => ({
      inscriptionId: inscription.id,
      date: inscription.date,
      etudiant: inscription.etudiant,
    }));
  }
}
