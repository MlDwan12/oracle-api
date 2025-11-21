import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import {
  IPasswordHasher,
  IUserQueriesRepository,
  IUserRepository,
} from '../ports';
import { User } from '../../domain';
import { ICreateUser, IUpdateUser } from 'src/shared/types/user';
import { Logger } from 'nestjs-pino';

@Injectable()
export class UserService {
  constructor(
    private readonly repo: IUserRepository,
    private readonly repoQuery: IUserQueriesRepository,
    private readonly i18n: I18nService,
    private readonly hasher: IPasswordHasher,
    private readonly logger: Logger,
  ) {}

  async create(dto: ICreateUser): Promise<void> {
    const user = await this.repo.findByLogin(dto.login);
    const { login, password } = dto;

    if (!login.trim() || !password.trim())
      throw new BadRequestException(
        this.i18n.t('common.auth.invalid_credentials'),
      );

    if (user) {
      throw new ConflictException(this.i18n.t('common.user.already_exists'));
    }

    const hashedPassword = await this.hasher.hash(dto.password);

    await this.repo.create({
      ...dto,
      password: hashedPassword,
    });
  }

  async findOne(id: string): Promise<User | null> {
    const user = await this.repoQuery.findById(id);

    if (!user) {
      throw new NotFoundException(this.i18n.t('common.user.not_found'));
    }

    return user;
  }

  async findOneByLogin(login: string): Promise<User | null> {
    const user = await this.repoQuery.findByLogin(login);

    return user;
  }

  findAll(): Promise<User[]> {
    return this.repoQuery.findAll();
  }

  async update(id: string, dto: IUpdateUser): Promise<void> {
    const user = await this.findOne(id);
    let loginExists: User | null = null;

    if (!user) {
      throw new NotFoundException(this.i18n.t('common.user.not_found'));
    }

    if (dto.login) loginExists = await this.findOneByLogin(dto.login);

    if (loginExists && loginExists.id !== id) {
      throw new ConflictException(this.i18n.t('common.user.already_exists'));
    }

    if (dto.password) {
      dto.password = await this.hasher.hash(dto.password);
    }

    if (
      (dto.login && !dto.login.trim()) ||
      (dto.password && !dto.password.trim())
    )
      throw new BadRequestException(
        this.i18n.t('common.auth.invalid_credentials'),
      );

    await this.repo.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);

    if (!user) {
      throw new NotFoundException(this.i18n.t('common.user.not_found'));
    }

    return this.repo.remove(id);
  }

  async validateCredentials(
    login: string,
    password: string,
  ): Promise<User | null> {
    const user = await this.repo.findByLogin(login);

    if (!user) return null;

    const match = await this.hasher.compare(password, user.password);

    return match ? user : null;
  }
}
