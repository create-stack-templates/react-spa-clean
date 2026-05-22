export type ApiResponse<T> = {
  data: T;
  message: string;
  status: number;
};

export type ApiError = {
  message: string;
  status: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
};
