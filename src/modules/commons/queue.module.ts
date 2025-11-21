import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigService } from '@nestjs/config';
import { QueueConfig, RedisConfig } from 'src/shared/types/configs';

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const redis = config.getOrThrow<RedisConfig>('redis');
        const queue = config.getOrThrow<QueueConfig>('queue');

        return {
          connection: {
            host: redis.host,
            port: redis.port,
            password: redis.password || undefined,
          },
          prefix: queue.prefix,
        };
      },
    }),
    BullModule.registerQueue({
      name: 'MAIN_QUEUE',
    }),
  ],
  exports: [BullModule],
})
export class QueueModule {}
