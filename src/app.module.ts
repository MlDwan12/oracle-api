import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';

import {
  RedisModule,
  QueueModule,
  DatabaseModule,
  LoggerPinoModule,
  AppI18nModule,
} from './modules/commons';
import { AppConfigModule } from './modules/commons/config.module';
import { HealthModule } from './modules/health/health.module';
import { ResponseModule } from './modules/commons/response.module';
import { UserModule } from './modules/users/infrastructure/user.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    AppConfigModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60, // окно в секундах
          limit: 20, // запросов в окне
        },
      ],
    }),
    DatabaseModule,
    LoggerPinoModule,
    RedisModule,
    QueueModule,
    HealthModule,
    ResponseModule,
    AppI18nModule,
    UserModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
