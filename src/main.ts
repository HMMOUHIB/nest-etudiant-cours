import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validation automatique des DTO (class-validator)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Documentation Swagger : http://localhost:3000/api
  const config = new DocumentBuilder()
    .setTitle('API Etudiant / Cours')
    .setDescription(
      'NestJS + TypeORM + PostgreSQL : gestion des étudiants, des cours et des inscriptions ' +
        '(relation ManyToMany transformée en entité CoursEtudiant avec une date).',
    )
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = app.get(ConfigService).get<number>('PORT') ?? 3000;
  await app.listen(port);
  console.log(`API : http://localhost:${port}  |  Swagger : http://localhost:${port}/api`);
}
bootstrap();
