export type ApiSuccess<T> = {
  success: true;
  timestamp: string;
  data: T;
};
