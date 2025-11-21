import { UnauthorizedException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { I18nService } from 'nestjs-i18n';
import { Response } from 'express';
import { UserService } from 'src/modules/users/application/services';
import { RegisterDto, LoginDto } from '../dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UserService,
    private readonly jwt: JwtService,
    private readonly i18n: I18nService,
  ) {}

  private async generateAccessToken(userId: string) {
    return this.jwt.signAsync(
      { sub: userId },
      {
        secret: process.env.JWT_SECRET,
        expiresIn: Number(process.env.JWT_EXPIRES_IN),
      },
    );
  }

  private async generateRefreshToken(userId: string) {
    return this.jwt.signAsync(
      { sub: userId, type: 'refresh' },
      {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: Number(process.env.JWT_REFRESH_EXPIRES_IN),
      },
    );
  }

  private setCookies(res: Response, access: string, refresh: string) {
    res.cookie('access_token', access, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: Number(process.env.JWT_EXPIRES_IN) * 1000,
    });

    res.cookie('refresh_token', refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: Number(process.env.JWT_REFRESH_EXPIRES_IN) * 1000,
    });
  }

  async register(dto: RegisterDto, res: Response) {
    await this.users.create(dto);

    const user = await this.users.findOneByLogin(dto.login);

    if (!user) {
      throw new UnauthorizedException(this.i18n.t('common.user.not_found'));
    }

    const access = await this.generateAccessToken(user.id);
    const refresh = await this.generateRefreshToken(user.id);

    this.setCookies(res, access, refresh);

    return {
      message: this.i18n.t('common.auth.login_success'),
    };
  }

  async login(dto: LoginDto, res: Response) {
    const valid = await this.users.validateCredentials(dto.login, dto.password);

    if (!valid) {
      throw new UnauthorizedException(
        this.i18n.t('common.auth.invalid_credentials'),
      );
    }

    const access = await this.generateAccessToken(valid.id);
    const refresh = await this.generateRefreshToken(valid.id);

    this.setCookies(res, access, refresh);

    return {
      message: this.i18n.t('common.auth.login_success'),
    };
  }
}
