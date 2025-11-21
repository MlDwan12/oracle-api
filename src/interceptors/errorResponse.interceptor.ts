import {
  Injectable,
  NestInterceptor,
  Inject,
  ExecutionContext,
  CallHandler,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Logger } from 'nestjs-pino';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable()
export class ErrorInterceptor implements NestInterceptor {
  constructor(@Inject(Logger) private readonly logger: Logger) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((err: any) => {
        const req = context.switchToHttp().getRequest<Request>();

        const status =
          err instanceof HttpException
            ? err.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;

        let message: string | string[] = 'Internal server error';

        if (err instanceof HttpException) {
          const response = err.getResponse();

          if (typeof response === 'object' && response !== null) {
            const res = response as Record<string, any>;

            if (Array.isArray(res.message)) {
              message = res.message;
            } else if (typeof res.message === 'string') {
              message = res.message;
            }
          }

          // строковые ответы HttpException (редко)
          if (typeof response === 'string') {
            message = response;
          }
        }

        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        this.logger.error({ error: err }, 'API Error');

        return throwError(
          () =>
            new HttpException(
              {
                success: false,
                timestamp: new Date().toISOString(),
                path: req.url,
                error: {
                  message,
                  status,
                },
              },
              status,
            ),
        );
      }),
    );
  }
}
