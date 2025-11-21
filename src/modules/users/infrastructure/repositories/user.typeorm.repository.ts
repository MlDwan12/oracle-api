import { Injectable } from '@nestjs/common';
import { IUserRepository } from '../../application/ports/user.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserTypeormEntity } from '../entities/user.typeorm';
import { User } from '../../domain/user.entity';
import { BaseRepository } from 'src/shared/repository/base.repository';

@Injectable()
export class UserTypeormRepository
  extends BaseRepository
  implements IUserRepository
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

  async create(data: Omit<User, 'id'>): Promise<User> {
    const entity = this.repo.create(data);
    const saved = await this.repo.save(entity);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<User | null> {
    const entity = await this.repo.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByLogin(login: string): Promise<User | null> {
    const entity = await this.repo.findOne({ where: { login } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<User[]> {
    const list = await this.repo.find();
    return list.map((e) => this.toDomain(e));
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    await this.repo.update(id, data);
    const updated = await this.repo.findOneOrFail({ where: { id } });
    return this.toDomain(updated);
  }

  async remove(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
