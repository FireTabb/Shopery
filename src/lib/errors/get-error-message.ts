import type { AppErrorCode } from "./error-codes";
import { ERROR_CODES } from "./error-codes";

export function getErrorMessage(error: AppErrorCode): string {
  switch (error) {
    // product errors
    case ERROR_CODES.PRODUCT_FETCH_FAILED:
      return "Failed to load products. Please try again.";
    case ERROR_CODES.FEATURED_PRODUCT_FETCH_FAILED:
      return "Failed to load featured products. Please try again.";
    case ERROR_CODES.PRODUCT_NOT_FOUND:
      return "This product could not be found or is no longer available.";
    case ERROR_CODES.PRODUCT_OUT_OF_STOCK:
      return "This product is out of stock! Check later.";
    case ERROR_CODES.PRODUCT_UNAVAILABLE:
      return "This product is unavailable. Please try again later.";

    // category errors
    case ERROR_CODES.CATEGORY_FETCH_FAILED:
      return "Failed to load product categories. Please try again.";
    case ERROR_CODES.TOP_CATEGORY_FETCH_FAILED:
      return "Failed to load top categories. Please try again.";

    // brand errors
    case ERROR_CODES.BRAND_FETCH_FAILED:
      return "Failed to load brands. Please try again.";
    case ERROR_CODES.BRAND_ID_FETCH_FAILED:
      return "Failed to retrieve the brand ID. Please try again.";

    // tag errors
    case ERROR_CODES.TAG_FETCH_FAILED:
      return "Failed to load product tags. Please try again.";
    case ERROR_CODES.TAG_ID_FETCH_FAILED:
      return "Failed to retrieve the tag ID. Please try again.";

    // auth errors
    case ERROR_CODES.AUTH_USER_FETCH_FAILED:
      return "Failed to retrieve your account information. Please try again.";
    case ERROR_CODES.AUTH_USER_REGISTER_FAILED:
      return "We couldn't create your account. Please try again.";
    case ERROR_CODES.AUTH_USER_LOGIN_FAILED:
      return "Invalid email or password.";
    case ERROR_CODES.AUTH_USER_SIGN_OUT_FAILED:
      return "Failed to sign out. Please try again.";
    case ERROR_CODES.AUTH_USER_NOT_AUTHENTICATED:
      return "You must be logged in to perform this action.";
    case ERROR_CODES.FEATURED_PRODUCT_FETCH_FAILEDD:
      return "Failed to load your account profile. Please try again.";
    case ERROR_CODES.AUTH_PASSWORD_RESET_EMAIL_FAILED:
      return "We couldn't send the password reset email. Please try again.";
    case ERROR_CODES.AUTH_PASSWORD_UPDATE_FAILED:
      return "Failed to update your password. Please try again.";

    // wishlist errors
    case ERROR_CODES.WISHLIST_FETCH_FAILED:
      return "Failed to load your wishlist. Please try again.";
    case ERROR_CODES.WISHLIST_ADD_FAILED:
      return "Failed to add product to your wishlist. Please try again.";
    case ERROR_CODES.WISHLIST_REMOVE_FAILED:
      return "Failed to remove product from your wishlist. Please try again.";

    // cart errors
    case ERROR_CODES.CART_FETCH_FAILED:
      return "Failed to load your cart. Please try again.";
    case ERROR_CODES.CART_ADD_FAILED:
      return "Failed to add product to your cart. Please try again.";
    case ERROR_CODES.CART_UPDATE_FAILED:
      return "Failed to update product in your cart. Please try again.";
    case ERROR_CODES.CART_REMOVE_FAILED:
      return "Failed to remove product from your cart. Please try again.";
    case ERROR_CODES.CART_PRODUCT_NOT_FOUND:
      return "Failed to find product in the cart.";

    // checkout errors
    case ERROR_CODES.ORDER_CREATE_FAILED:
      return "Failed to create your order. Please try again.";
    case ERROR_CODES.PAYMENT_PROCESS_FAILED:
      return "Failed to process your payment. Please try again.";

    // validation errors
    case ERROR_CODES.VALIDATION_INVALID_INPUT:
      return "Please check your input and make sure all fields are valid.";

    // profile errors
    case ERROR_CODES.PROFILE_CREATE_FAILED:
      return "Failed to create your profile. Please try again.";
    case ERROR_CODES.PROFILE_FETCH_FAILED:
      return "Failed to load your profile. Please try again.";
    case ERROR_CODES.ORDERS_FETCH_FAILED:
      return "Failed to load your orders. Please try again.";
    case ERROR_CODES.AUTH_PROFILE_UPDATE_FAILED:
      return "Failed to update your profile. Please try again.";

    // review errors
    case ERROR_CODES.REVIEW_FETCH_FAILED:
      return "Failed to load reviews. Please try again.";
    case ERROR_CODES.REVIEW_CREATE_FAILED:
      return "Failed to submit your review. Please try again.";
    case ERROR_CODES.REVIEW_DELETE_FAILED:
      return "Failed to delete your review. Please try again.";
    case ERROR_CODES.REVIEW_NOT_FOUND:
      return "Review not found or you don't have permission to delete it.";

    // default error
    case ERROR_CODES.INTERNAL_SERVER_ERROR:
      return "An unexpected server error occurred. Please try again.";

    default:
      return "Something went wrong. Please try again.";
  }
}
