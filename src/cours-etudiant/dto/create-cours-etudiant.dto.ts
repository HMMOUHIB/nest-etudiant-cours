import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, Min } from 'class-validator';

export class CreateCoursEtudiantDto {
  @ApiProperty({ example: 1, description: "Id de l'étudiant" })
  @IsInt()
  @Min(1)
  etudiantId: number;

  @ApiProperty({ example: 1, description: 'Id du cours' })
  @IsInt()
  @Min(1)
  coursId: number;

  @ApiPropertyOptional({
    example: '2026-11-30',
    description: "Date d'inscription (YYYY-MM-DD). Par défaut : aujourd'hui",
  })
  @IsOptional()
  @IsDateString()
  date?: string;
}
