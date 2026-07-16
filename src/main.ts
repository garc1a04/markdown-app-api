import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppConfigService } from './config/app-config.service';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  const config = app.get(AppConfigService);

  app.setGlobalPrefix(`api/v${config.system.VERSION}`);
  await app.listen(config.system.PORT);

  logger.log(`Server run on: ${config.system.URL}/api/v${config.system.VERSION}`);
  logger.log(`Docs run on: ${config.system.URL}/api/v${config.system.VERSION}/docs`);
}

bootstrap();