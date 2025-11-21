import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
  Patch,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  CreateUserDto,
  UpdateUserDto,
  UserResponseDto,
} from '../application/dto';
import { UserService } from '../application/services';
import {
  ApiConflictResponse,
  ApiExtraModels,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';
import {
  ApiErrorResponse,
  ApiSuccessBase,
  MessageResponse,
} from 'src/shared/class';
import { I18nService } from 'nestjs-i18n';

@ApiTags('Users')
@Controller({
  path: 'users',
  version: '1',
})
export class UserController {
  constructor(
    private readonly service: UserService,
    private readonly i18n: I18nService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create user' })
  @ApiExtraModels(ApiSuccessBase, MessageResponse, ApiErrorResponse)
  @ApiOkResponse({
    description: 'User successfully created',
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
  @ApiConflictResponse({
    description: 'User with this login already exists',
    schema: {
      allOf: [{ $ref: getSchemaPath(ApiErrorResponse) }],
    },
  })
  async create(@Body() dto: CreateUserDto) {
    await this.service.create(dto);

    return { message: this.i18n.t('common.user.created_successfully') };
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiExtraModels(ApiSuccessBase, UserResponseDto)
  @ApiOkResponse({
    description: 'Complete list of users',
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiSuccessBase) },
        {
          type: 'object',
          properties: {
            data: {
              items: { $ref: getSchemaPath(UserResponseDto) },
            },
          },
        },
      ],
    },
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by id' })
  @ApiExtraModels(ApiSuccessBase, UserResponseDto, ApiErrorResponse)
  @ApiOkResponse({
    description: 'User found',
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiSuccessBase) },
        {
          type: 'object',
          properties: {
            data: {
              $ref: getSchemaPath(UserResponseDto),
            },
          },
        },
      ],
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      allOf: [{ $ref: getSchemaPath(ApiErrorResponse) }],
    },
  })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update user' })
  @ApiExtraModels(ApiSuccessBase, UserResponseDto, ApiErrorResponse)
  @ApiOkResponse({
    description: 'User found',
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
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      allOf: [{ $ref: getSchemaPath(ApiErrorResponse) }],
    },
  })
  async update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateUserDto,
  ) {
    await this.service.update(id, dto);
    return { message: this.i18n.t('common.user.updated_successfully') };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  @ApiExtraModels(ApiSuccessBase, MessageResponse, ApiErrorResponse)
  @ApiOkResponse({
    description: 'User deleted',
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
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      allOf: [{ $ref: getSchemaPath(ApiErrorResponse) }],
    },
  })
  async remove(@Param('id', new ParseUUIDPipe()) id: string) {
    await this.service.remove(id);

    return { message: this.i18n.t('common.user.deleted_successfully') };
  }
}
