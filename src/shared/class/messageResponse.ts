import { ApiProperty } from '@nestjs/swagger';

export class MessageResponse {
  @ApiProperty({ example: 'Успешный запрос', type: 'string' })
  message: string;
}
