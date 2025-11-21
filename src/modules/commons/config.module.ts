import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EnvSchema } from 'src/config';
import appConfig from 'src/config/app.config';
import authConfig from 'src/config/auth.config';
import databaseConfig from 'src/config/database.config';
import loggerConfig from 'src/config/logger.config';
import queueConfig from 'src/config/queue.config';
import redisConfig from 'src/config/redis.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (env) => EnvSchema.parse(env),
      load: [
        appConfig,
        databaseConfig,
        redisConfig,
        queueConfig,
        loggerConfig,
        authConfig,
      ],
    }),
  ],
})
export class AppConfigModule {}
