import { ApiError, ApiSuccess } from './';

export type ApiResponse<T> = ApiSuccess<T> | ApiError;
