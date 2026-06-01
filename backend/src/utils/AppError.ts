class AppError extends Error {
  statusCode: number;
  status: string;
  errors: Record<string, any> | null;

  constructor(
    message: string,
    statusCode: number = 500,
    options: Record<string, any> = {},
  ) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "failed" : "error";
    this.errors = options.errors || null;
  }
}

export default AppError;
