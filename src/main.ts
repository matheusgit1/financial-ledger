import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app/app.module';
import cors from 'cors';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const port = 3000;

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.use(
    cors({
      origin: 'http://localhost:3000',
    }),
  );

  app.setGlobalPrefix('orbe-ledger');



  await app.listen(port, '0.0.0.0', () => {
    console.log(`Orbe Ledger service rodando na porta ${port}`);
  });
}

bootstrap();