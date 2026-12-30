import { isRedirectError } from "next/dist/client/components/redirect-error";
import type { ActionResult } from "./action-result";
import { AppError } from "./app-error";
import { ERROR_CODES } from "./error-codes";

export async function withActionResult<T>(
  operation: string,
  run: () => Promise<T>,
): Promise<ActionResult<T>> {
  try {
    return {
      success: true,
      data: await run(),
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    if (error instanceof AppError) {
      return {
        success: false,
        error: {
          code: error.code,
        },
      };
    }

    console.error(`[${operation}]`, error);

    return {
      success: false,
      error: {
        code: ERROR_CODES.INTERNAL_SERVER_ERROR,
      },
    };
  }
}
