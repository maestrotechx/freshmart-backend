import { z } from 'zod';

const booleanFromString = z.preprocess((value) => {
  if (typeof value === 'boolean') return value;

  if (typeof value === 'string') {
    const normalizedValue = value.toLowerCase().trim();

    if (normalizedValue === 'true') return true;
    if (normalizedValue === 'false') return false;
  }

  return value;
}, z.boolean());

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),

  APP_NAME: z.string().min(1),

  APP_PORT: z.coerce.number().int().positive(),

  API_PREFIX: z.string().min(1),

  CORS_ORIGINS: z.preprocess((value) => {
    if (typeof value === 'string') {
      return value
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
    }

    return value;
  }, z.array(z.string().url()).min(1)),

  THROTTLE_TTL: z.coerce.number().int().positive(),

  THROTTLE_LIMIT: z.coerce.number().int().positive(),

  SWAGGER_ENABLED: booleanFromString,

  DATABASE_URL: z.string().min(1),

  DIRECT_URL: z.string().min(1),

  JWT_ACCESS_SECRET: z.string().min(32),

  JWT_REFRESH_SECRET: z.string().min(32),

  JWT_ACCESS_TOKEN_TTL_SECONDS: z.coerce.number().int().positive(),

  JWT_REFRESH_TOKEN_TTL_SECONDS: z.coerce.number().int().positive(),

  OTEL_ENABLED: booleanFromString.default(true),

  OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: z.string().url().optional(),

  OTEL_SERVICE_NAME: z.string().min(1).optional(),

  OTEL_SERVICE_VERSION: z.string().min(1).optional(),
});

export type EnvConfig = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>) {
  const parsedConfig = envSchema.safeParse(config);

  if (!parsedConfig.success) {
    console.error('Invalid environment variables:');
    console.error(parsedConfig.error.flatten().fieldErrors);

    throw new Error('Environment validation failed');
  }

  return parsedConfig.data;
}
