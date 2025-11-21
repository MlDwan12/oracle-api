import { z } from 'zod';

export const EnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  APP_PORT: z.coerce.number().int().min(1).max(65535),

  // Database
  DB_HOST: z.string(),
  DB_PORT: z.coerce.number().int().min(1).max(65535),
  DB_USER: z.string(),
  DB_PASS: z.string(),
  DB_NAME: z.string(),

  // Redis
  REDIS_HOST: z.string(),
  REDIS_PORT: z.coerce.number().int().min(1).max(65535),
  REDIS_PASS: z.string().optional(),

  // Queue (Bull)
  QUEUE_PREFIX: z.string().default('oracle_queue'),

  // Logger
  LOG_LEVEL: z.string().default('info'),
  LOG_PRETTY: z.enum(['true', 'false']).default('false'),
  LOG_TIME: z.string().default('SYS:standard'),

  // Auth: Access tokens
  JWT_SECRET: z.string().min(1, 'JWT_SECRET is required'),

  JWT_EXPIRES_IN: z.coerce.number().int().min(1).default(86400),

  // Auth: Refresh tokens
  JWT_REFRESH_SECRET: z.string().min(1, 'JWT_REFRESH_SECRET is required'),

  JWT_REFRESH_EXPIRES_IN: z.coerce.number().int().min(1).default(604800),

  // Password salt rounds
  PASSWORD_SALT: z.coerce.number().int().min(4).max(20).default(12),
});

export type TEnv = z.infer<typeof EnvSchema>;
