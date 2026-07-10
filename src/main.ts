import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap')

  await app.listen(process.env.PORT ?? 3000);
  logger.log("Server run on: http://localhost:3000")
}

bootstrap();