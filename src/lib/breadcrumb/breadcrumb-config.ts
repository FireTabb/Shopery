export const breadcrumbConfig: Record<string, { label: string; href?: string }> = {
  products: { label: "Shop" },
  cart: { label: "Cart" },
  wishlist: { label: "Wishlist" },
  profile: { label: "Account", href: "/profile/dashboard" },
  orders: { label: "My Orders", href: "/profile/orders" },
  "edit-account": { label: "Setting", href: "/profile/edit-account" },
};
