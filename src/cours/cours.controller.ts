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
import { CoursService } from './cours.service';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@ApiTags('Cours')
@Controller('cours')
export class CoursController {
  constructor(private readonly coursService: CoursService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un cours' })
  create(@Body() dto: CreateCoursDto) {
    return this.coursService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les cours' })
  findAll() {
    return this.coursService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Afficher un cours avec ses inscriptions' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.findOne(id);
  }

  @Get(':id/etudiants')
  @ApiOperation({ summary: 'Lister les étudiants inscrits à un cours' })
  findEtudiants(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.findEtudiants(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un cours' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCoursDto) {
    return this.coursService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un cours (et ses inscriptions)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.remove(id);
  }
}
