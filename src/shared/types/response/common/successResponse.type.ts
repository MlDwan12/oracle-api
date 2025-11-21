export type SuccessResponse<T> = {
  success: true;
  timestamp: string;
  data: T;
};
