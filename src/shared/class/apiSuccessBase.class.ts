import { ApiProperty } from '@nestjs/swagger';

export class ApiSuccessBase {
  @ApiProperty({ example: true })
  success: true;

  @ApiProperty({ example: '2025-11-19T10:00:00.000Z' })
  timestamp: string;
}
