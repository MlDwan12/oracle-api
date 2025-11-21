import { registerAs } from '@nestjs/config';
import { LoggerConfig } from 'src/shared/types/configs';

export default registerAs(
  'logger',
  (): LoggerConfig => ({
    level: process.env.LOG_LEVEL || 'info',
    pretty: (process.env.LOG_PRETTY || '').toLowerCase() === 'true',
    translateTime: process.env.LOG_TIME || 'SYS:standard',
  }),
);
