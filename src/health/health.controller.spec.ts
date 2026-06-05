import { Test, TestingModule } from '@nestjs/testing';
import { HealthCheckService, PrismaHealthIndicator } from '@nestjs/terminus';
import { HealthController } from './health.controller';

jest.mock('../database/prisma.service', () => ({
  PrismaService: class PrismaService {},
}));

import { PrismaService } from '../database/prisma.service';

describe('HealthController', () => {
  let controller: HealthController;

  const healthCheckService = {
    check: jest.fn(),
  };

  const prismaHealthIndicator = {
    pingCheck: jest.fn(),
  };

  const prismaService = {};

  beforeEach(async () => {
    healthCheckService.check.mockReset();
    prismaHealthIndicator.pingCheck.mockReset();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: HealthCheckService,
          useValue: healthCheckService,
        },
        {
          provide: PrismaHealthIndicator,
          useValue: prismaHealthIndicator,
        },
        {
          provide: PrismaService,
          useValue: prismaService,
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('returns liveness status', () => {
    expect(controller.check()).toEqual({
      status: 'ok',
      timestamp: expect.any(String),
    });
  });

  it('checks database readiness', async () => {
    const readinessResult = {
      status: 'ok',
      info: {
        database: {
          status: 'up',
        },
      },
    };

    healthCheckService.check.mockResolvedValue(readinessResult);
    prismaHealthIndicator.pingCheck.mockResolvedValue({
      database: {
        status: 'up',
      },
    });

    await expect(controller.readiness()).resolves.toEqual(readinessResult);
    expect(healthCheckService.check).toHaveBeenCalledWith([expect.any(Function)]);

    const [databaseCheck] = healthCheckService.check.mock.calls[0][0];
    await databaseCheck();

    expect(prismaHealthIndicator.pingCheck).toHaveBeenCalledWith(
      'database',
      prismaService,
      {
        timeout: 5000,
      },
    );
  });
});
