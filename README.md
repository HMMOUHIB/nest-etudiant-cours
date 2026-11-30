# API Etudiant / Cours — NestJS + TypeORM + PostgreSQL + Swagger

Chapitre 3 : TypeORM et interaction avec une base de données — relations entre entités.

## Modélisation

Relation de départ : un étudiant suit plusieurs cours, un cours a plusieurs étudiants.

```
Etudiant  * ──────────── *  Cours
```

Comme l'inscription doit porter une **date**, la relation `@ManyToMany` / `@JoinTable` ne suffit pas
(la table de jointure générée automatiquement ne peut pas contenir de colonne supplémentaire).
On la **transforme** donc en une entité intermédiaire `CoursEtudiant` :

```
Etudiant 1 ──── * CoursEtudiant * ──── 1 Cours
                    (date)
```

| Entité          | Table            | Relations                                                       |
|-----------------|------------------|-----------------------------------------------------------------|
| `Etudiant`      | `etudiant`       | `@OneToMany` → `inscriptions`                                    |
| `Cours`         | `cours`          | `@OneToMany` → `inscriptions`                                    |
| `CoursEtudiant` | `cours_etudiant` | `@ManyToOne` → `etudiant`, `@ManyToOne` → `cours` (`onDelete: CASCADE`) |

Contrainte `UNIQUE (etudiantId, coursId)` : un étudiant ne peut pas s'inscrire deux fois au même cours.

## Lancer le projet

```bash
# 1. Base de données PostgreSQL (Docker)
docker compose up -d

# 2. Variables d'environnement
cp .env.example .env

# 3. Dépendances + démarrage
npm install
npm run start:dev
```

- API : http://localhost:3000
- Swagger : http://localhost:3000/api

Les tables sont créées automatiquement (`synchronize: true`).

## Endpoints

### Etudiants
| Méthode | Route                    | Description                           |
|---------|--------------------------|---------------------------------------|
| POST    | `/etudiants`             | Créer un étudiant                     |
| GET     | `/etudiants`             | Lister les étudiants                  |
| GET     | `/etudiants/:id`         | Un étudiant avec ses inscriptions     |
| GET     | `/etudiants/:id/cours`   | Les cours d'un étudiant (avec date)   |
| PATCH   | `/etudiants/:id`         | Modifier                              |
| DELETE  | `/etudiants/:id`         | Supprimer (supprime ses inscriptions) |

### Cours
| Méthode | Route                    | Description                              |
|---------|--------------------------|------------------------------------------|
| POST    | `/cours`                 | Créer un cours                           |
| GET     | `/cours`                 | Lister les cours                         |
| GET     | `/cours/:id`             | Un cours avec ses inscriptions           |
| GET     | `/cours/:id/etudiants`   | Les étudiants inscrits (avec date)       |
| PATCH   | `/cours/:id`             | Modifier                                 |
| DELETE  | `/cours/:id`             | Supprimer (supprime ses inscriptions)    |

### Inscriptions (CoursEtudiant)
| Méthode | Route                | Description                                         |
|---------|----------------------|-----------------------------------------------------|
| POST    | `/inscriptions`      | Inscrire un étudiant à un cours                     |
| GET     | `/inscriptions`      | Lister les inscriptions                             |
| GET     | `/inscriptions/:id`  | Une inscription                                     |
| PATCH   | `/inscriptions/:id`  | Modifier la date                                    |
| DELETE  | `/inscriptions/:id`  | Désinscrire                                         |

Exemple d'inscription :

```json
POST /inscriptions
{ "etudiantId": 1, "coursId": 1, "date": "2026-11-30" }
```

`date` est optionnelle (par défaut : la date du jour).

## Gestion des erreurs

- `400` : données invalides (`ValidationPipe` + `class-validator`, `ParseIntPipe`)
- `404` : étudiant / cours / inscription introuvable (`NotFoundException`)
- `409` : email déjà utilisé, ou étudiant déjà inscrit au cours (`ConflictException`)

## Notions du cours utilisées

`ConfigModule` + `ConfigService`, `TypeOrmModule.forRootAsync`, `autoLoadEntities`, `@Entity`, `@Column`,
`@PrimaryGeneratedColumn`, `@CreateDateColumn`, `@OneToMany` / `@ManyToOne`, `onDelete`, `@Unique`,
`TypeOrmModule.forFeature`, `@InjectRepository`, `save`, `find`, `findOne`, `findOneBy`, `preload`,
`delete`, `relations`, exceptions HTTP de Nest, Swagger (`@nestjs/swagger`).
