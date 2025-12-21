export class HttpError<T = Record<string, unknown>> extends Error {
  public statusCode: number;
  public meta: T;

  constructor(message: string, statusCode: number, meta: T) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.meta = meta;

    Object.setPrototypeOf(this, HttpError.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

// Usage for a specific error type
export class ValidationError extends HttpError<
  { field: string; constraint: string }[]
> {
  constructor(errors: { field: string; constraint: string }[]) {
    super("Validation Failed", 400, errors);
  }
}
