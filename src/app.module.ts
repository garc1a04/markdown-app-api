import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppConfigModule } from './config/app-config.module';
import configuration from './config/configuration';
import { schema } from './config/validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: '.env',
      expandVariables: true,
      validationSchema: schema,
    }),
    AppConfigModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
