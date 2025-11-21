import { Module } from '@nestjs/common';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { UserModule } from '../users/infrastructure/user.module';
import { AuthService } from './application/services';
import { AuthController } from './presentation';
import { AuthConfig } from 'src/shared/types/configs/auth.config';

@Module({
  imports: [
    UserModule,

    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],

      // ← Указываем ЯВНО тип
      useFactory: (config: ConfigService): JwtModuleOptions => {
        const auth = config.getOrThrow<AuthConfig>('auth');

        return {
          secret: auth.accessSecret,
          signOptions: {
            expiresIn: Number(auth.accessExpiresIn), // ← теперь ОК
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [JwtModule],
})
export class AuthModule {}
