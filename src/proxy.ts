
import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/src/lib/supabase/proxy";

const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
];

export async function proxy(request: NextRequest) {
  const {
    response,
    isAuthenticated,
    isRecoveryFlow,
  } = await updateSession(request);

  const pathname = request.nextUrl.pathname;

  const isAuthRoute = authRoutes.includes(pathname);
  const isResetPasswordRoute = pathname === "/reset-password";

  let redirectUrl: URL | null = null;

  if (isAuthenticated && isAuthRoute) {
    redirectUrl = new URL("/", request.url);
  }

  if (isResetPasswordRoute && (!isAuthenticated || !isRecoveryFlow)) {
    redirectUrl = new URL("/", request.url);
  }

  if (redirectUrl) {
    const redirectResponse = NextResponse.redirect(redirectUrl);

    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie);
    });

    return redirectResponse;
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
