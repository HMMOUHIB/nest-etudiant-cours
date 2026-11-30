import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@Injectable()
export class EtudiantService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly etudiantRepository: Repository<Etudiant>,
  ) {}

  async create(dto: CreateEtudiantDto): Promise<Etudiant> {
    await this.checkEmailLibre(dto.email);
    return this.etudiantRepository.save(dto);
  }

  findAll(): Promise<Etudiant[]> {
    return this.etudiantRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Etudiant> {
    const etudiant = await this.etudiantRepository.findOne({
      where: { id },
      relations: { inscriptions: { cours: true } },
    });
    if (!etudiant) {
      throw new NotFoundException(`L'étudiant d'id ${id} n'existe pas`);
    }
    return etudiant;
  }

  async update(id: number, dto: UpdateEtudiantDto): Promise<Etudiant> {
    if (dto.email) await this.checkEmailLibre(dto.email, id);
    // preload : charge l'entité existante et remplace les valeurs envoyées
    const etudiant = await this.etudiantRepository.preload({ id, ...dto });
    if (!etudiant) {
      throw new NotFoundException(`L'étudiant d'id ${id} n'existe pas`);
    }
    return this.etudiantRepository.save(etudiant);
  }

  async remove(id: number): Promise<{ message: string }> {
    const result = await this.etudiantRepository.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`L'étudiant d'id ${id} n'existe pas`);
    }
    return { message: `Etudiant ${id} supprimé` };
  }

  // Liste des cours suivis par un étudiant (avec la date d'inscription)
  async findCours(id: number) {
    const etudiant = await this.findOne(id);
    return etudiant.inscriptions.map((inscription) => ({
      inscriptionId: inscription.id,
      date: inscription.date,
      cours: inscription.cours,
    }));
  }

  private async checkEmailLibre(email: string, idCourant?: number) {
    const existant = await this.etudiantRepository.findOneBy({ email });
    if (existant && existant.id !== idCourant) {
      throw new ConflictException(`L'email ${email} est déjà utilisé`);
    }
  }
}
