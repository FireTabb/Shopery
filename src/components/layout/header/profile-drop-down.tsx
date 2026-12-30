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
          title: "Something went wrong",
          description: "Please try again.",
        });
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline">
            {userFullName} <CircleUser className={`${!userFullName && "w-6! h-6!"}`} />
          </Button>
        }
      />

      <DropdownMenuContent className="w-40" align="start">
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
