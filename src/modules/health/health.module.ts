import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { HealthController } from './health.controller';
import {
  TypeormHealthIndicator,
  RedisHealthIndicator,
  QueueHealthIndicator,
} from './indicators';
import { QueueModule } from '../commons';

@Module({
  imports: [
    TerminusModule,
    HttpModule,
    QueueModule,
    TypeOrmModule, // нужно, чтобы получить DataSource
  ],
  controllers: [HealthController],
  providers: [
    TypeormHealthIndicator,
    RedisHealthIndicator,
    QueueHealthIndicator,
  ],
})
export class HealthModule {}
