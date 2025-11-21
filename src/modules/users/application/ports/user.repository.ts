import { User } from '../../domain';

export abstract class IUserRepository {
  abstract create<K extends keyof User>(
    user: Omit<User, 'id'>,
  ): Promise<Pick<User, K>>;

  abstract findById<K extends keyof User>(
    id: string,
  ): Promise<Pick<User, K> | null>;

  abstract findByLogin<K extends keyof User>(
    login: string,
  ): Promise<Pick<User, K> | null>;

  abstract findAll<K extends keyof User>(): Promise<Pick<User, K>[]>;

  abstract update<K extends keyof User>(
    id: string,
    data: Partial<User>,
  ): Promise<Pick<User, K>>;

  abstract remove(id: string): Promise<void>;
}
