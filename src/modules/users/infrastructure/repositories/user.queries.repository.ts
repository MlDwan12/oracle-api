import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UserTypeormEntity } from '../entities/user.typeorm';
import { User } from '../../domain/user.entity';
import { BaseRepository } from 'src/shared/repository';
import { IUserQueriesRepository } from '../../application/ports/user.queries.repository';

@Injectable()
export class UserQueriesRepository
  extends BaseRepository
  implements IUserQueriesRepository
{
  constructor(
    @InjectRepository(UserTypeormEntity)
    private readonly repo: Repository<UserTypeormEntity>,
  ) {
    super();
  }

  private toDomain(entity: UserTypeormEntity): User {
    return new User(entity.id, entity.login, entity.password);
  }

  async findById(id: string): Promise<User | null> {
    const entity = await this.repo.findOne({
      where: { id },
      select: ['id', 'login'],
    });

    return entity ? this.toDomain(entity) : null;
  }

  async findByLogin(login: string): Promise<User | null> {
    const entity = await this.repo.findOne({
      where: { login },
      select: ['id', 'login'],
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<User[]> {
    const entities = await this.repo.find({
      select: ['id', 'login'],
    });

    return entities.map((e) => this.toDomain(e));
  }
}
