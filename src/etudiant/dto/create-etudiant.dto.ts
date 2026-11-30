import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Hamzaoui' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  nom: string;

  @ApiProperty({ example: 'Mouhib' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  prenom: string;

  @ApiProperty({ example: 'mouhib@tek-up.tn' })
  @IsEmail()
  email: string;
}
