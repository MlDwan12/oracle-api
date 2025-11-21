import { ApiProperty } from '@nestjs/swagger';
import { UserResponse } from 'src/shared/types/user/userResponse.type';

export class UserResponseDto implements UserResponse {
  @ApiProperty({
    example: 'bd38e6db-e02a-4b58-8f19-2b7b5b0f6d98',
    description: 'Уникальный идентификатор юзера(UUID)',
  })
  id: string;

  @ApiProperty({
    example: 'john_doe',
    description: 'Логин юзера',
  })
  login: string;
}
