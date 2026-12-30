"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { ResetPasswordFormValues, resetPasswordSchema } from "../schemas/reset-password-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { resetPasswordAction } from "@/src/app/actions/auth-actions";
import { Eye, EyeOff } from "lucide-react";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

function ResetPasswordForm() {
  const [isPending, startTransition] = useTransition();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = (values: ResetPasswordFormValues) => {
    startTransition(async () => {
      try {
        const result = await resetPasswordAction(values);

        if (!result.success) {
          setError("root.server", {
            message: getErrorMessage(result.error.code),
          });
          return;
        }
      } catch {
        setError("root.server", {
          message: "Something went wrong. Please try again.",
        });
      }
    });
  };

  return (
    <div className="w-full flex justify-center items-center py-10 px-4">
      {/* =========================================
          Form Card Container
          ========================================= */}
      <div className="w-full max-w-130 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
        {/* Header */}
        <h2 className="h4s text-center text-gray-900 mb-8">Reset Your Password</h2>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
          {/* =========================================
              Inputs Section
              ========================================= */}

          {/* New Password Input */}
          <div className="flex flex-col gap-1.5 relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bmr px-4 py-3.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all pr-12"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}

          {/* Confirm New Password Input */}
          <div className="flex flex-col gap-1.5 relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              className="w-full bmr px-4 py-3.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all pr-12"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}

          {/* =========================================
              Submit Button
              ========================================= */}

          <button
            type="submit"
            disabled={isPending}
            className="w-full h-12 mt-2 bg-primary text-white rounded-full bms hover:bg-hard-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {isPending ? "Updating Password..." : "Reset Password"}
          </button>
          {errors.root?.server && (
            <p className="text-sm text-red-500">{errors.root.server.message}</p>
          )}
        </form>

        {/* =========================================
            Footer (Login Link)
            ========================================= */}
        <div className="mt-8 text-center">
          <p className="bsr text-gray-500">
            Have no Account? {"  "}
            <Link
              href={"register"}
              className="bss text-gray-900 hover:text-primary transition-colors"
            >
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordForm;
