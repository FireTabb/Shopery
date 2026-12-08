import { mapWishlist } from "../mapper/wishlist-mapper";
import { getWishlist } from "../service/wishlist-service";
import WishlistPage from "./wishlist-page";

async function WishlistPageContent() {
  const databaseWishlist = await getWishlist();
  const wishlist = databaseWishlist.map((item) => mapWishlist(item));

  return (
    <div className="wrapper">
      <WishlistPage wishlist={wishlist} />
    </div>
  );
}

export default WishlistPageContent;
