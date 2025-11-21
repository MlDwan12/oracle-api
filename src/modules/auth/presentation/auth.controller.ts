import { Controller, Post, Body, Res } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiOperation,
  ApiOkResponse,
  getSchemaPath,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import {
  ApiSuccessBase,
  ApiErrorResponse,
  MessageResponse,
} from 'src/shared/class';
import { AuthTokenResponse, RegisterDto, LoginDto } from '../application/dto';
import { AuthService } from '../application/services';
import { Response } from 'express';

@Controller({
  path: 'auth',
  version: '1',
})
@ApiExtraModels(ApiSuccessBase, ApiErrorResponse, AuthTokenResponse)
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register new user' })
  @ApiOkResponse({
    description: 'User registered',
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiSuccessBase) },
        {
          type: 'object',
          properties: {
            data: { $ref: getSchemaPath(MessageResponse) },
          },
        },
      ],
    },
  })
  @ApiBadRequestResponse({
    description: 'Validation error',
    schema: {
      allOf: [{ $ref: getSchemaPath(ApiErrorResponse) }],
    },
  })
  register(
    @Body() dto: RegisterDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.service.register(dto, res);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiOkResponse({
    description: 'Authenticated successfully',
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiSuccessBase) },
        {
          type: 'object',
          properties: {
            data: { $ref: getSchemaPath(MessageResponse) },
          },
        },
      ],
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid credentials',
    schema: {
      allOf: [{ $ref: getSchemaPath(ApiErrorResponse) }],
    },
  })
  @ApiBadRequestResponse({
    description: 'Validation error',
    schema: {
      allOf: [{ $ref: getSchemaPath(ApiErrorResponse) }],
    },
  })
  @Post('login')
  login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    return this.service.login(dto, res);
  }
}
