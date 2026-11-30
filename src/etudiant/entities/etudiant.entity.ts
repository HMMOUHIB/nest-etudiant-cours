import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiant/entities/cours-etudiant.entity';

@Entity('etudiant')
export class Etudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  nom: string;

  @Column({ length: 50 })
  prenom: string;

  @Column({ unique: true })
  email: string;

  @CreateDateColumn()
  createdAt: Date;

  // Etudiant 1 ---- * CoursEtudiant
  @OneToMany(() => CoursEtudiant, (inscription) => inscription.etudiant)
  inscriptions: CoursEtudiant[];
}
