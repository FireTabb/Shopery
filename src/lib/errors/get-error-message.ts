import type { AppErrorCode } from "./error-codes";
import { ERROR_CODES } from "./error-codes";

export function getErrorMessage(error: AppErrorCode): string {
  switch (error) {
    //   product errors
    case ERROR_CODES.PRODUCT_FETCH_FAILED:
      return "Failed to load products. Please try again.";
    case ERROR_CODES.FEATUREDN_PRODUCT_FETCH_FAILED:
      return "Failed to load featured products. Please try again.";
    case ERROR_CODES.PRODUCT_NOT_FOUND:
      return "The requested product could not be found.";

    //   category errors
    case ERROR_CODES.TOP_CATEGORY_FETCH_FAILED:
      return "Failed to load top categories. Please try again.";
    case ERROR_CODES.CATEGORY_FETCH_FAILED:
      return "Failed to load categories. Please try again.";

    //   brand errors
    case ERROR_CODES.BRAND_FETCH_FAILED:
      return "Failed to load brands. Please try again.";

    //   tag errors
    case ERROR_CODES.TAG_FETCH_FAILED:
      return "Failed to load tags. Please try again.";

    //   auth errors
    case ERROR_CODES.AUTH_USER_FETCH_FAILED:
      return "Failed to load user.";

    default:
      return "Something went wrong. Please try again.";
  }
}
