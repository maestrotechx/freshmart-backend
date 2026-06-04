import './instrumentation';

import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configureApp } from './bootstrap/app.setup';
import { getBootstrapConfig } from './bootstrap/bootstrap.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const bootstrapConfig = getBootstrapConfig(configService);

  configureApp(app, bootstrapConfig);

  const { apiPrefix, port, swaggerEnabled } = bootstrapConfig;
  await app.listen(port);

  console.log(`Server running on http://localhost:${port}/${apiPrefix}`);

  if (swaggerEnabled) {
    console.log(
      `Swagger docs running on http://localhost:${port}/${apiPrefix}/docs`,
    );
  }
}

bootstrap();
