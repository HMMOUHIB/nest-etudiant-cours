import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateCoursDto {
  @ApiProperty({ example: 'NestJS - TypeORM' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  titre: string;

  @ApiPropertyOptional({ example: 'Relations entre entités avec TypeORM' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 21 })
  @IsOptional()
  @IsInt()
  @Min(0)
  nbHeures?: number;
}
