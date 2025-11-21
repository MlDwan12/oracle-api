import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from 'nestjs-pino';
import helmet from 'helmet';
import * as cookieParser from 'cookie-parser';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import * as express from 'express';
import * as compression from 'compression';
import type { Request, Response, NextFunction } from 'express';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { strictSanitizer, xssSanitizer } from './common/middleware';

async function bootstrap() {
  // Создаём приложение Nest с буферизацией логов.
  // bufferLogs: true — нужно, чтобы pino перехватил все логи с самого старта.
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const config = app.get(ConfigService);

  const logger = app.get(Logger);
  // Устанавливаем pino как основной логгер приложения.
  // Важно: использовать только app.get(Logger), а не строки типа 'NestPinoLogger'.
  app.useLogger(logger);

  // Устанавливаем глобальный prefix
  app.setGlobalPrefix('api');

  // Подключаем Helmet — набор middleware для безопасности:
  // защита от XSS, CSRF, Clickjacking, MIME-sniffing и др.
  app.use(helmet());

  // Ограничиваем максимальный размер JSON тела
  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ limit: '5mb', extended: true }));

  // Сжатие ответов
  app.use(compression());

  // Включаем CORS.
  // origin: true — автоматическое разрешение всех доменов.
  // credentials: true — позволяет работать с cookie.
  app.enableCors({
    origin: ['http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Парсер cookies — нужен если работаешь с cookie-based auth или сессиями.
  app.use(cookieParser());

  app.use(strictSanitizer);
  app.use(xssSanitizer);

  // Request ID Correlation ID
  app.use(
    (req: Request & { id?: string }, res: Response, next: NextFunction) => {
      req.id = uuid();
      res.setHeader('X-Request-Id', req.id);
      next();
    },
  );

  // Подключаем глобальную валидацию DTO.
  // whitelist: true — удаляет поля, которых нет в DTO.
  // transform: true — приводит типы (например строку в number).
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // удаляет поля, которых нет в DTO
      transform: true, // преобразует примитивы
      transformOptions: {
        enableImplicitConversion: true,
      },
      forbidNonWhitelisted: true, // выбрасывает ошибку, если есть лишние поля
    }),
  );

  app.enableShutdownHooks();

  // Читаем порт из переменных окружения (PORT=3000)
  // Если переменной нет — используем 3000.
  const port = config.get<number>('app.port');

  // global versioning
  app.enableVersioning({
    type: VersioningType.URI, // /v1/users
  });

  // swagger
  const docs = new DocumentBuilder()
    .setTitle('API')
    .setDescription('Main API documentation')
    .setVersion('1.0')
    .build();

  if (process.env.NODE_ENV !== 'production') {
    const document = SwaggerModule.createDocument(app, docs, {
      ignoreGlobalPrefix: false,
    });
    SwaggerModule.setup('/docs', app, document);
  }

  await app.listen(port!);

  // Можно логировать URL, чтобы видеть по какому адресу работает приложение.
  const url = await app.getUrl();
  logger.log(`Application is running on: ${url}`);
}
void bootstrap();
