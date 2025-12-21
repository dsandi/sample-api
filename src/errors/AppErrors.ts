import { HttpError } from "./HttpError.js";

export class BadRequestError<T = Record<string, unknown>> extends HttpError<T> {
  constructor(message: string = "Bad Request", meta: T = {} as T) {
    super(message, 400, meta);
  }
}

export class NotFoundError<T = Record<string, unknown>> extends HttpError<T> {
  constructor(message: string = "Resource Not Found", meta: T = {} as T) {
    super(message, 404, meta);
  }
}

export class ConflictError<T = Record<string, unknown>> extends HttpError<T> {
  constructor(message: string = "Conflict", meta: T = {} as T) {
    super(message, 409, meta);
  }
}

export class InternalServerError<
  T = Record<string, unknown>,
> extends HttpError<T> {
  constructor(message: string = "Internal Server Error", meta: T = {} as T) {
    super(message, 500, meta);
  }
}
