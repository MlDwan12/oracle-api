/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Inject, Injectable } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
import { Logger } from 'nestjs-pino';
import { DataSource } from 'typeorm';

@Injectable()
export class TypeormHealthIndicator extends HealthIndicator {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(Logger) private readonly logger: Logger,
  ) {
    super();
  }

  async pingCheck(): Promise<HealthIndicatorResult> {
    try {
      await this.dataSource.query('SELECT 1');
      return this.getStatus('database', true);
    } catch (error) {
      this.logger.error(
        {
          error,
        },
        'HealthCheck: database connection failed',
      );
      return this.getStatus('database', false);
    }
  }
}
