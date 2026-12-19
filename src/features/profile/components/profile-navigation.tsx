"use client";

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

  const handleSubmit = async () => {
    try {
      const result = await signOutAction();

      if (!result.success) {
        toast.add({
          title: "failed",
          description: getErrorMessage(result.error.code),
        });
      }
    } catch (error) {
      console.error(error);
      toast.add({
        title: "failed",
        description: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <aside className="w-full max-h-fit max-w-78 bg-white rounded-xl border border-gray-100 shadow-sm py-7 select-none">
      {/* =========================================
        Header
        ========================================= */}
      <div className="px-6 mb-6">
        <h3 className="bls text-gray-900">Navigation</h3>
      </div>

      {/* =========================================
        Navigation List
        ========================================= */}
      <nav className="flex flex-col">
        {/* TODO: Map through your navigation tabs or replace activetab with usePathname() */}
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              // TODO: Add onClick or Link navigation handler here
              className={`w-full flex tabs-center gap-4 px-6 py-4 transition-colors relative text-left ${
                isActive
                  ? "bg-primary/10 text-gray-900"
                  : "text-gray-400 hover:text-primary hover:bg-gray-50"
              }`}
            >
              {/* Active Left Indicator Bar */}
              {isActive && <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}

              {/* Icon */}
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
        <form action={handleSubmit} className="w-full">
          <button
            type="submit"
            className={
              "w-full flex tabs-center cursor-pointer gap-4 px-6 py-4 transition-colors relative text-left text-gray-400 hover:text-red-500 hover:bg-red-50"
            }
          >
            {/* Icon */}
            <LogOut className={"w-5 h-5 shrink-0 transition-colors"} />
            <span className={"bmr"}>Log-out</span>
          </button>
        </form>
      </nav>
    </aside>
  );
}
