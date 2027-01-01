import { getCurrentUser } from "@/src/features/auth/services/get-current-user";
import Link from "next/link";
import { ProfileDropDown } from "./profile-drop-down";
import { Heart, ShoppingCart } from "lucide-react";
import { getWishlistProductCount } from "@/src/features/wishlist/services/wishlist-service";
import { getCartItemsCount } from "@/src/features/cart/services/cart-services";
import { getProfile } from "@/src/features/profile/services/profile-services";
import { AppError } from "@/src/lib/errors/app-error";

async function ActionButtons() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
        <div className="flex items-center gap-3 sm:gap-4 md:gap-5 text-gray-9">
          <Link
            href={"/login"}
            className="hover:text-primary relative transition-colors cursor-default"
          >
            <Heart />
          </Link>

          {/* Cart with Badge */}
          <Link
            href={"/login"}
            className="hover:text-primary relative transition-colors cursor-default"
          >
            <ShoppingCart />
          </Link>
          <Link
            className="hover:text-primary px-3! hover:border-soft-primary/50 transition-colors h-full! border rounded-full p-2"
            href={"/login"}
          >
            Log in
          </Link>
        </div>
      </div>
    );
  }

  let wishlistCount;
  let cartItemsCount;
  let profile;
  try {
    [wishlistCount, cartItemsCount, profile] = await Promise.all([
      getWishlistProductCount(),
      getCartItemsCount(),
      getProfile(),
    ]);
  } catch (error) {
    if (error instanceof AppError) return null;

    throw error;
  }

  return (
    <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
      {/* Icons */}
      <div className="flex items-center gap-3 sm:gap-4 md:gap-5 text-gray-9">
        <Link
          href={"/wishlist"}
          className="hover:text-primary relative transition-colors cursor-default"
        >
          <Heart />
          {wishlistCount ? (
            <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
              {wishlistCount}
            </span>
          ) : null}
        </Link>

        {/* Cart with Badge */}
        <Link
          href={"/cart"}
          className="hover:text-primary relative transition-colors cursor-default"
        >
          <ShoppingCart />
          {cartItemsCount ? (
            <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
              {cartItemsCount}
            </span>
          ) : null}
        </Link>

        {/* User Icon */}
        <ProfileDropDown userFullName={`${profile.first_name} ${profile.last_name}`} />
      </div>
    </div>
  );
}

export default ActionButtons;
