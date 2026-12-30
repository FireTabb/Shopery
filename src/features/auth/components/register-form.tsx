"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { registerSchema, type RegisterFormValues } from "../schemas/register-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerAction } from "@/src/app/actions/auth-actions";
import Link from "next/link";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

function RegisterForm() {
  // =========================================
  // UI State (Password Visibility)
  // =========================================
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (values: RegisterFormValues) => {
    startTransition(async () => {
      const result = await registerAction(values);

      if (!result.success) {
        setError("root.server", { message: getErrorMessage(result.error.code) });
        return;
      }
    });
  };

  // TODO: You can handle form logic (validation, submission) using react-hook-form and zod later.
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="w-full flex justify-center items-center py-10 px-4">
      {/* =========================================
          Form Card Container
          ========================================= */}
      <div className="w-full max-w-130 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
        {/* Header */}
        <h2 className="h4s text-center text-gray-900 mb-8">Create Account</h2>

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
          {/* FirstName Input */}
          <div className="flex flex-col gap-1.5">
            <input
              type="text"
              placeholder="first name"
              {...register("firstName")}
              className="w-full bmr px-4 py-3.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          {errors.firstName && <p className="text-sm text-red-500">{errors.firstName.message}</p>}
          {/* LastName Input */}
          <div className="flex flex-col gap-1.5">
            <input
              type="text"
              placeholder="last name"
              {...register("lastName")}
              className="w-full bmr px-4 py-3.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          {errors.lastName && <p className="text-sm text-red-500">{errors.lastName.message}</p>}

          {/* Password Input */}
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

          {/* Confirm Password Input */}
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
            {isPending ? "Creating Account..." : "Create Account"}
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
            Already have account{" "}
            <Link
              href={"/login"}
              className="bss text-gray-900 hover:text-primary transition-colors"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
