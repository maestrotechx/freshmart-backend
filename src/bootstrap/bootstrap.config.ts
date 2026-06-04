import { ConfigService } from '@nestjs/config';

export type BootstrapConfig = {
  apiPrefix: string;
  corsOrigins: string[];
  port: number;
  swaggerEnabled: boolean;
};

export function getBootstrapConfig(
  configService: ConfigService,
): BootstrapConfig {
  return {
    apiPrefix: configService.getOrThrow<string>('API_PREFIX'),
    corsOrigins: configService.getOrThrow<string[]>('CORS_ORIGINS'),
    port: configService.getOrThrow<number>('APP_PORT'),
    swaggerEnabled: configService.getOrThrow<boolean>('SWAGGER_ENABLED'),
  };
}
