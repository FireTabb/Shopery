"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { signOutAction } from "@/src/app/actions/auth-actions";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { toast } from "@/components/ui/toast";

import { CircleUser, SquareArrowLeftExit } from "lucide-react";
import Link from "next/link";

export function ProfileDropDown({ userFullName }: { userFullName: string | null }) {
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
          title: "Loged out",
          description: "you have loged out from your account.",
        });
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" className="px-2 sm:px-4" aria-label="Profile menu">
            <span className="hidden sm:inline truncate max-w-40">{userFullName}</span>
            <CircleUser className="w-6! h-6! shrink-0" />
          </Button>
        }
      />

      <DropdownMenuContent className="w-40 sm:w-44" align="end" sideOffset={8}>
        <DropdownMenuGroup>
          <Link href={"/profile/dashboard"} className="w-full">
            <DropdownMenuItem className="w-full">Profile</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <Link href={"/profile/orders"} className="w-full">
            <DropdownMenuItem className="w-full">Orders</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <Link href={"/wishlist"} className="w-full">
            <DropdownMenuItem className="w-full">Wishlist</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <Link href={"/cart"} className="w-full">
            <DropdownMenuItem className="w-full">Shopping cart</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <Link href={"/profile/edit-account"} className="w-full">
            <DropdownMenuItem className="w-full">Setting</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            disabled={isPending}
            onClick={handleSubmit}
            className="w-full justify-between"
          >
            {isPending ? "Logging out..." : "Log out"}
            <SquareArrowLeftExit />
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
