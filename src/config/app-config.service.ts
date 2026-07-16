import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DatabaseConfig, StorageConfig, SystemConfig } from './types';

@Injectable()
export class AppConfigService {

    constructor(private readonly configService: ConfigService) { }

    get system(): SystemConfig {
        return this.configService.get<SystemConfig>('system', { infer: true })
    }

    get database(): DatabaseConfig {
        return this.configService.get<DatabaseConfig>('database', { infer: true })
    }

    get storage(): StorageConfig {
        return this.configService.get<StorageConfig>('storage', { infer: true })
    }
}
