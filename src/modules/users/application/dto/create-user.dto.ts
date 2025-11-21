import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';
import { ICreateUser } from 'src/shared/types/user';

export class CreateUserDto implements ICreateUser {
  @ApiProperty({
    description: 'Unique login identifier for user',
    example: 'john_doe',
  })
  @IsString()
  login: string;

  @ApiProperty({
    description: 'User password',
    example: 'strongP@ssw0rd',
    minLength: 8,
    maxLength: 30,
  })
  @IsString()
  @Length(8, 30)
  password: string;
}
