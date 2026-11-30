import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { EtudiantService } from './etudiant.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@ApiTags('Etudiants')
@Controller('etudiants')
export class EtudiantController {
  constructor(private readonly etudiantService: EtudiantService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un étudiant' })
  create(@Body() dto: CreateEtudiantDto) {
    return this.etudiantService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les étudiants' })
  findAll() {
    return this.etudiantService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Afficher un étudiant avec ses inscriptions' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantService.findOne(id);
  }

  @Get(':id/cours')
  @ApiOperation({ summary: "Lister les cours d'un étudiant" })
  findCours(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantService.findCours(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un étudiant' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEtudiantDto,
  ) {
    return this.etudiantService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un étudiant (et ses inscriptions)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantService.remove(id);
  }
}
