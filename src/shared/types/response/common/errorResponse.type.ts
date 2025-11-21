export interface ErrorResponse {
  success: false;
  timestamp: string;
  path: string;
  error: {
    message: string | string[];
    status: number;
  };
}
