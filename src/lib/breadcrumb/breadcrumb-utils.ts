import { breadcrumbConfig } from "./breadcrumb-config";

export type BreadcrumbItem = {
  label: string;
  href: string;
  isCurrentPage: boolean;
};

type GenerateBreadcrumbsOptions = {
  productName?: string;
  orderNumber?: string;
};

export function generateBreadcrumbs(
  pathname: string,
  options?: GenerateBreadcrumbsOptions,
): BreadcrumbItem[] {
  let segments = pathname.split("/").filter(Boolean);

  const profileHref = breadcrumbConfig["profile"]?.href;
  const normalizedPath = "/" + segments.join("/");

  if (profileHref === "/profile/dashboard" && normalizedPath === "/profile/dashboard") {
    segments = ["profile"];
  }

  const breadcrumbs: BreadcrumbItem[] = [
    {
      label: "Home",
      href: "/",
      isCurrentPage: false,
    },
  ];

  segments.forEach((segment, index) => {
    const previousSegment = segments[index - 1];
    const config = breadcrumbConfig[segment];

    let label = config?.label ?? segment;
    let href = `/${segments.slice(0, index + 1).join("/")}`;

    if (previousSegment === "products") {
      label = options?.productName ?? "Product Details";
    }

    if (previousSegment === "orders") {
      label = options?.orderNumber ? `Order #${options.orderNumber}` : "Order Details";
      href = `/orders/${segment}`;
    }

    if (config?.href) {
      href = config.href;
    }

    breadcrumbs.push({
      label,
      href,
      isCurrentPage: index === segments.length - 1,
    });
  });

  return breadcrumbs;
}
