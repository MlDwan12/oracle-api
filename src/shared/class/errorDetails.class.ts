import { ApiProperty } from '@nestjs/swagger';

export class ErrorDetails {
  @ApiProperty({ example: ['Error message'] })
  message: string | string[];

  @ApiProperty({ example: 404 })
  status: number;
}
