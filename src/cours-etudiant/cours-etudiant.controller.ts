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
import { CoursEtudiantService } from './cours-etudiant.service';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@ApiTags('Inscriptions (CoursEtudiant)')
@Controller('inscriptions')
export class CoursEtudiantController {
  constructor(private readonly inscriptionService: CoursEtudiantService) {}

  @Post()
  @ApiOperation({ summary: 'Inscrire un étudiant à un cours' })
  inscrire(@Body() dto: CreateCoursEtudiantDto) {
    return this.inscriptionService.inscrire(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les inscriptions' })
  findAll() {
    return this.inscriptionService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Afficher une inscription' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.inscriptionService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: "Modifier la date d'une inscription" })
  updateDate(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCoursEtudiantDto,
  ) {
    return this.inscriptionService.updateDate(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Désinscrire (supprimer une inscription)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inscriptionService.remove(id);
  }
}
