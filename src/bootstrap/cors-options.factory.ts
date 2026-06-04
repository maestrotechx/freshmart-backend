import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

export function createCorsOptions(corsOrigins: string[]): CorsOptions {
  return {
    origin: corsOrigins,
    credentials: true,
  };
}
