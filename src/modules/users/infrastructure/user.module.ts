import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserTypeormEntity } from './entities/user.typeorm';

import { UserService } from '../application/services/user.service';
import { UserController } from '../presentation';
import { AppI18nModule } from 'src/modules/commons';
import { BcryptPasswordHasher } from '../application/services';
import { UserQueriesRepository, UserTypeormRepository } from './repositories';
import {
  IUserRepository,
  IUserQueriesRepository,
  IPasswordHasher,
} from '../application/ports';

@Module({
  imports: [TypeOrmModule.forFeature([UserTypeormEntity]), AppI18nModule],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: IUserRepository,
      useClass: UserTypeormRepository,
    },
    {
      provide: IUserQueriesRepository,
      useClass: UserQueriesRepository,
    },
    {
      provide: IPasswordHasher,
      useClass: BcryptPasswordHasher,
    },
  ],
  exports: [UserService],
})
export class UserModule {}
