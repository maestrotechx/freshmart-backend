import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';

jest.mock('./../src/database/prisma.service', () => ({
  PrismaService: class PrismaService {
    async onModuleDestroy() {
      return undefined;
    }
  },
}));

import { configureApp } from './../src/bootstrap/app.setup';
import { getBootstrapConfig } from './../src/bootstrap/bootstrap.config';

describe('HealthController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(() => {
    process.env.NODE_ENV = 'test';
    process.env.APP_NAME = 'FreshMart API';
    process.env.APP_PORT = '4000';
    process.env.API_PREFIX = 'api';
    process.env.CORS_ORIGINS = 'http://localhost:3000';
    process.env.THROTTLE_TTL = '60000';
    process.env.THROTTLE_LIMIT = '100';
    process.env.SWAGGER_ENABLED = 'false';
    process.env.JWT_ACCESS_SECRET =
      'test-access-secret-that-is-longer-than-32-characters';
    process.env.JWT_REFRESH_SECRET =
      'test-refresh-secret-that-is-longer-than-32-characters';
    process.env.JWT_ACCESS_TOKEN_TTL_SECONDS = '900';
    process.env.JWT_REFRESH_TOKEN_TTL_SECONDS = '2592000';
    process.env.DATABASE_URL =
      'postgresql://freshmart:freshmart@localhost:5432/freshmart_test';
    process.env.DIRECT_URL =
      'postgresql://freshmart:freshmart@localhost:5432/freshmart_test';
  });

  beforeEach(async () => {
    const { AppModule } = require('./../src/app.module') as typeof import('./../src/app.module');
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(
      app,
      getBootstrapConfig(moduleFixture.get<ConfigService>(ConfigService)),
    );

    await app.init();
  });

  it('/api/v1/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toEqual({
          status: 'ok',
          timestamp: expect.any(String),
        });
      });
  });

  afterEach(async () => {
    await app?.close();
  });
});
