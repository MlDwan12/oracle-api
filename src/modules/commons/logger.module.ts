import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { ConfigService } from '@nestjs/config';
import { LoggerConfig } from 'src/shared/types/configs';

@Module({
  imports: [
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const logger = config.getOrThrow<LoggerConfig>('logger');

        return {
          pinoHttp: {
            level: logger.level,
            transport: logger.pretty
              ? {
                  target: 'pino-pretty',
                  options: {
                    colorize: true,
                    translateTime: logger.translateTime,
                    singleLine: false,
                  },
                }
              : undefined,
          },
        };
      },
    }),
  ],
})
export class LoggerPinoModule {}
