import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import express from 'express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const logger = new Logger('Bootstrap');
  const configService = app.get(ConfigService);

  const port = Number(configService.get<string>('PORT', '3100'));

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const frontendPath = resolve(__dirname, '../../frontend/dist');

  const indexPath = resolve(frontendPath, 'index.html');

  if (existsSync(indexPath)) {
    app.use(
      express.static(frontendPath, {
        index: 'index.html',
      }),
    );

    logger.log(`Serving frontend from ${frontendPath}`);
  } else {
    logger.warn(`Frontend build not found: ${indexPath}`);
  }

  app.enableShutdownHooks();

  await app.listen(port, '0.0.0.0');

  logger.log(`MeetingFlow is running on port ${port}`);
}

void bootstrap();
