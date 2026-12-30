"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { ForgotPasswordFormValues, forgotPasswordSchema } from "../schemas/forgot-password-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { forgotPasswordAction } from "@/src/app/actions/auth-actions";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

function ForgotPasswordForm() {
  const [isPending, startTransition] = useTransition();
  const [isEmailSent, setIsEmailSent] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    setIsEmailSent(false);

    startTransition(async () => {
      try {
        const result = await forgotPasswordAction(values);

        if (!result.success) {
          setError("root.server", {
            message: getErrorMessage(result.error.code),
          });
          return;
        }

        setIsEmailSent(true);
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

          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="w-full bmr px-4 py-3.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}

          {/* =========================================
              Submit Button
              ========================================= */}

          <button
            type="submit"
            disabled={isPending}
            className="w-full h-12 mt-2 bg-primary text-white rounded-full bms hover:bg-hard-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {isPending ? "Sending..." : "Send Reset Link"}
          </button>

          {errors.root?.server && (
            <p className="text-sm text-red-500">{errors.root.server.message}</p>
          )}

          {isEmailSent && (
            <p className="text-sm text-green-600">
              Password reset email has been sent. Please check your inbox.
            </p>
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

export default ForgotPasswordForm;
