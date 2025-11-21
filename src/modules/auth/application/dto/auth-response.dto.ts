import { ApiProperty } from '@nestjs/swagger';

export class AuthTokenResponse {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1...' })
  access_token: string;
}
