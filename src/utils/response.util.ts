import { ApiSuccess, ApiError } from 'src/shared/types/response/api';

export class ResponseUtil {
  static success<T>(data: T): ApiSuccess<T> {
    return {
      success: true,
      timestamp: new Date().toISOString(),
      data,
    };
  }

  static error(
    path: string,
    message: string | string[],
    status: number,
  ): ApiError {
    return {
      success: false,
      timestamp: new Date().toISOString(),
      path,
      error: { message, status },
    };
  }
}
