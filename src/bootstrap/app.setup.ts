import { VersioningType, type INestApplication } from '@nestjs/common';
import type { BootstrapConfig } from './bootstrap.config';
import { createCorsOptions } from './cors-options.factory';
import { setupSwagger } from './swagger.setup';
import { createValidationPipe } from './validation-pipe.factory';

export function configureApp(
  app: INestApplication,
  { apiPrefix, corsOrigins, swaggerEnabled }: BootstrapConfig,
) {
  app.setGlobalPrefix(apiPrefix);

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.enableCors(createCorsOptions(corsOrigins));

  app.useGlobalPipes(createValidationPipe());

  setupSwagger(app, {
    apiPrefix,
    enabled: swaggerEnabled,
  });
}
