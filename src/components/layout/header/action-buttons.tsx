import { signOutAction } from "@/src/app/actions/auth-actions";
import { getCurrentUser } from "@/src/features/auth/services/get-current-user";
import { SquareArrowLeftExit } from "lucide-react";
import Link from "next/link";
import { ProfileDropDown } from "./profile-drop-down";

async function ActionButtons() {
  const user = await getCurrentUser();
  return (
    <div className="flex items-center gap-4 sm:gap-6">
      {/* Icons */}
      <div className="flex items-center gap-4 sm:gap-5 text-gray-9">
        <button className="hover:text-primary transition-colors">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Cart with Badge */}
        <button className="relative hover:text-primary transition-colors">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
          <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
            3
          </span>
        </button>

        {/* User Icon */}
        {user ? (
          <>
            <ProfileDropDown userFirstName={user.user_metadata.first_name} />
          </>
        ) : (
          <Link
            className="hover:text-primary px-3! hover:border-soft-primary/50 transition-colors h-full! border rounded-full p-2"
            href={"/login"}
          >
            Log in
          </Link>
        )}
      </div>
    </div>
  );
}

export default ActionButtons;
