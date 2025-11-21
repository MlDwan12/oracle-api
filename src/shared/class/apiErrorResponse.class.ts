import { ApiProperty } from '@nestjs/swagger';
import { ErrorDetails } from './errorDetails.class';

export class ApiErrorResponse {
  @ApiProperty({ example: false })
  success: false;

  @ApiProperty({ example: '2025-11-19T10:00:00.000Z' })
  timestamp: string;

  @ApiProperty({ example: '/api/v1/users' })
  path: string;

  @ApiProperty({
    type: () => ErrorDetails,
  })
  error: ErrorDetails;
}
