import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Etudiant } from '../../etudiant/entities/etudiant.entity';
import { Cours } from '../../cours/entities/cours.entity';

/**
 * Transformation de la relation  Etudiant * ---- * Cours
 * en une entité intermédiaire qui porte l'attribut "date" :
 *
 *   Etudiant 1 ---- * CoursEtudiant * ---- 1 Cours
 *                       (date)
 *
 * On n'utilise PAS @ManyToMany/@JoinTable car la table de jointure générée
 * automatiquement ne peut pas contenir de colonne supplémentaire.
 */
@Entity('cours_etudiant')
@Unique('UQ_etudiant_cours', ['etudiant', 'cours']) // un étudiant ne s'inscrit qu'une fois au même cours
export class CoursEtudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  // onDelete est géré du côté ManyToOne (la clé étrangère etudiantId est ici)
  @ManyToOne(() => Etudiant, (etudiant) => etudiant.inscriptions, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  etudiant: Etudiant;

  // clé étrangère coursId
  @ManyToOne(() => Cours, (cours) => cours.inscriptions, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  cours: Cours;
}
