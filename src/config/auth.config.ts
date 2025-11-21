import { registerAs } from '@nestjs/config';
import { AuthConfig } from 'src/shared/types/configs/auth.config';

export default registerAs(
  'auth',
  (): AuthConfig => ({
    accessSecret: process.env.JWT_SECRET ?? '',
    accessExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',

    refreshSecret: process.env.JWT_REFRESH_SECRET ?? '',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
  }),
);
