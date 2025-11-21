/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { Logger } from 'nestjs-pino';

@Injectable()
export class QueueHealthIndicator extends HealthIndicator {
  constructor(
    @InjectQueue('MAIN_QUEUE') private readonly queue: Queue,
    private readonly logger: Logger,
  ) {
    super();
  }

  async pingCheck(): Promise<HealthIndicatorResult> {
    try {
      await this.queue.getJobCounts();
      return this.getStatus('queue', true);
    } catch (error) {
      this.logger.error({ error }, 'HealthCheck: queue connection failed');
      return this.getStatus('queue', false);
    }
  }
}
