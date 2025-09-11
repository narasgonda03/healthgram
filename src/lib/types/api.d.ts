interface ApiResponse<BodyType = unknown, MetaType = unknown> {
  success: boolean;
  status: number;
  message: BodyType;
  meta?: MetaType;
}

interface ApiErrorResponse {
  error: {
    message: string;
  };
}
