import { AppErrorCode } from "./error-codes";

type AppErrorOptions = {
  message: string;
  code: AppErrorCode;
  statusCode?: number;
  cause?: unknown;
};

export class AppError extends Error {
  code: AppErrorCode;
  statusCode?: number;

  constructor({ message, code, statusCode, cause }: AppErrorOptions) {
    super(message, { cause });

    this.code = code;
    this.statusCode = statusCode;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
