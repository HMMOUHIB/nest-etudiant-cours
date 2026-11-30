import { ApiProperty } from '@nestjs/swagger';
import { IsDateString } from 'class-validator';

export class UpdateCoursEtudiantDto {
  @ApiProperty({ example: '2026-12-01', description: "Nouvelle date d'inscription" })
  @IsDateString()
  date: string;
}
