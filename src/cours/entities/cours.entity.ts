import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiant/entities/cours-etudiant.entity';

@Entity('cours')
export class Cours {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  titre: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'int', default: 0 })
  nbHeures: number;

  @CreateDateColumn()
  createdAt: Date;

  // CoursEtudiant * ---- 1 Cours
  @OneToMany(() => CoursEtudiant, (inscription) => inscription.cours)
  inscriptions: CoursEtudiant[];
}
