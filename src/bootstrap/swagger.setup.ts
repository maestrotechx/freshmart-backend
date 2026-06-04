import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

type SwaggerSetupOptions = {
  apiPrefix: string;
  enabled: boolean;
};

export function setupSwagger(
  app: INestApplication,
  { apiPrefix, enabled }: SwaggerSetupOptions,
) {
  if (!enabled) {
    return;
  }

  const config = new DocumentBuilder()
    .setTitle('FreshMart API')
    .setDescription('Ecommerce backend API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup(`${apiPrefix}/docs`, app, document);
}
