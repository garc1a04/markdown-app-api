import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function createGlobalSettings(version: string) {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix(`api/v${version ?? '1'}`);
  return app
}

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const version = process.env.VERSION ?? '1';

  const app = await createGlobalSettings(version);
  await app.listen(process.env.PORT ?? 3000);

  const url = await app.getUrl();
  logger.log(`Server run on: ${url}/api/v${version}`);
  logger.log(`Docs run on: ${url}/docs`);
}

bootstrap();