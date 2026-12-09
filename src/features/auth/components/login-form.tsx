"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormValues } from "../schemas/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInAction } from "@/src/app/actions/auth-actions";
import Link from "next/link";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

function LoginForm() {
  // =========================================
  // UI State (Password Visibility)
  // =========================================
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (values: LoginFormValues) => {
    startTransition(async () => {
      const result = await signInAction(values);

      if (!result.success) {
        setError("root.server", { message: getErrorMessage(result.error.code) });
        return;
      }
    });
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full flex justify-center items-center py-10 px-4">
      {/* =========================================
          Form Card Container
          ========================================= */}
      <div className="w-full max-w-130 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
        {/* Header */}
        <h2 className="h4s text-center text-gray-900 mb-8">Login</h2>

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

          {/* =========================================
              Submit Button
              ========================================= */}

          <Link
            href={"/forgot-password"}
            className="bsr mt text-gray-900 hover:text-primary transition-colors"
          >
            Forget Your Password ?
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="w-full h-12 mt-2 bg-primary text-white rounded-full bms hover:bg-hard-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {isPending ? "Logging in..." : "Login"}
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
            Have no Account ? {"  "}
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

export default LoginForm;
