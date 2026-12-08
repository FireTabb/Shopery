import { AppErrorCode } from "./error-codes";

export type ActionResult<T = undefined> =
  | { success: true; data: T }
  | { success: false; error: { code: AppErrorCode } };
