/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, Inject } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
import { Redis } from 'ioredis';
import { Logger } from 'nestjs-pino';

@Injectable()
export class RedisHealthIndicator extends HealthIndicator {
  constructor(
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
    @Inject(Logger) private readonly logger: Logger,
  ) {
    super();
  }

  async pingCheck(): Promise<HealthIndicatorResult> {
    try {
      await this.redis.ping();
      return this.getStatus('redis', true);
    } catch (error) {
      this.logger.error(
        {
          error,
        },
        'HealthCheck: redis connection failed',
      );

      return this.getStatus('redis', false);
    }
  }
}
