import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IUpdateUser } from 'src/shared/types/user';

export class UpdateUserDto
  extends PartialType(CreateUserDto)
  implements IUpdateUser {}
