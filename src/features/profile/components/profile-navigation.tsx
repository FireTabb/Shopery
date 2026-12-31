"use client";

import { useTransition } from "react";

import { signOutAction } from "@/src/app/actions/auth-actions";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

import { LayoutGrid, RefreshCw, Heart, ShoppingBag, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { title: "Dashboard", href: "/profile/dashboard", icon: LayoutGrid },
  { title: "Order History", href: "/profile/orders", icon: RefreshCw },
  { title: "Wishlist", href: "/wishlist", icon: Heart },
  { title: "Shopping Cart", href: "/cart", icon: ShoppingBag },
  { title: "Settings", href: "/profile/edit-account", icon: Settings },
];

export default function ProfileNavigation() {
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = () => {
    startTransition(async () => {
      try {
        const result = await signOutAction();

        if (!result.success) {
          toast.add({
            title: "Logout failed",
            description: getErrorMessage(result.error.code),
          });
        }
      } catch {
        toast.add({
          title: "Logout failed",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  return (
    <aside className="w-full lg:max-w-78 bg-white rounded-xl border border-gray-100 shadow-sm py-2 lg:py-7 select-none overflow-hidden">
      <div className="hidden lg:block px-6 mb-6">
        <h3 className="bls text-gray-900">Navigation</h3>
      </div>

      <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex items-center gap-2 lg:gap-4 px-4 lg:px-6 py-3 lg:py-4 transition-colors relative text-left shrink-0 whitespace-nowrap ${
                isActive
                  ? "bg-primary/10 text-gray-900"
                  : "text-gray-400 hover:text-primary hover:bg-gray-50"
              }`}
            >
              {isActive && (
                <span className="hidden lg:block absolute left-0 top-0 bottom-0 w-1 bg-primary" />
              )}

              <Icon
                className={`w-5 h-5 shrink-0 transition-colors ${
                  isActive ? "text-gray-900" : "text-gray-400 group-hover:text-primary"
                }`}
                strokeWidth={isActive ? 2.2 : 1.8}
              />

              <span
                className={`bmr ${isActive ? "bms text-gray-900" : "text-gray-500 group-hover:text-primary"}`}
              >
                {tab.title}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          disabled={isPending}
          onClick={handleSubmit}
          className="flex tabs-center cursor-pointer gap-2 lg:gap-4 px-4 lg:px-6 py-3 lg:py-4 transition-colors relative text-left text-gray-400 hover:text-red-500 hover:bg-red-50 disabled:opacity-50 shrink-0 whitespace-nowrap"
        >
          <LogOut className="w-5 h-5 shrink-0 transition-colors" />
          <span className="bmr">{isPending ? "Logging out..." : "Log-out"}</span>
        </button>
      </nav>
    </aside>
  );
}
