import { AppErrorCode } from "./error-codes";

export type ActionResault<T = undefined> =
  | { success: true; data: T }
  | { success: false; error: { code: AppErrorCode } };
