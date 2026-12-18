"use client";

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
import { CircleUser, SquareArrowLeftExit } from "lucide-react";
import Link from "next/link";

export function ProfileDropDown({ userFullName }: { userFullName: string | null }) {
  const handleSubmit = async () => {
    await signOutAction();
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
          <form action={handleSubmit} className="w-full h-full">
            <button type="submit" className="justify-between w-full flex items-center">
              <DropdownMenuItem className="w-full">
                Log out
                <SquareArrowLeftExit />
              </DropdownMenuItem>
            </button>
          </form>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
