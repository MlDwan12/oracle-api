import { User } from '../../domain';

export abstract class IUserQueriesRepository {
  abstract findById(id: string): Promise<User | null>;
  abstract findByLogin(login: string): Promise<User | null>;
  abstract findAll(): Promise<User[]>;
}
