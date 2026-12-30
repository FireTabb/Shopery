import { redirect } from "next/navigation";
import { mapWishlist } from "../mapper/wishlist-mapper";
import { getWishlist } from "../services/wishlist-service";
import WishlistPage from "./wishlist-page";
import { getCurrentUser } from "../../auth/services/get-current-user";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function WishlistPageContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  let databaseWishlist;
  try {
    databaseWishlist = await getWishlist();
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-16 md:mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  const wishlist = databaseWishlist.map((item) => mapWishlist(item));

  return (
    <div className="wrapper">
      <WishlistPage wishlist={wishlist} />
    </div>
  );
}

export default WishlistPageContent;
