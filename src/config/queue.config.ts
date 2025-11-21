import { registerAs } from '@nestjs/config';
import { QueueConfig } from 'src/shared/types/configs';

export default registerAs(
  'queue',
  (): QueueConfig => ({
    prefix: process.env.QUEUE_PREFIX ?? 'oracle_queue',
    queues: ['MAIN_QUEUE'],
  }),
);
