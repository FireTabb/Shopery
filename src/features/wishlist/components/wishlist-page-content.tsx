import { redirect } from "next/navigation";
import { mapWishlist } from "../mapper/wishlist-mapper";
import { getWishlist } from "../services/wishlist-service";
import WishlistPage from "./wishlist-page";
import { getCurrentUser } from "../../auth/services/get-current-user";

async function WishlistPageContent() {
  const databaseWishlist = await getWishlist();
  const wishlist = databaseWishlist.map((item) => mapWishlist(item));

  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="wrapper">
      <WishlistPage wishlist={wishlist} />
    </div>
  );
}

export default WishlistPageContent;
