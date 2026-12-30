"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { EditAccountFormValues, editAccountSchema } from "../../schema/edit-account-schema";
import { useTransition } from "react";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { updateProfileAction } from "../../actions/edit-account-actions";
import { DatabaseProfile } from "../../services/profile-services";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

type EtitAccountFormProps = {
  profile: DatabaseProfile;
};

function EtitAccountForm({ profile }: EtitAccountFormProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<EditAccountFormValues>({
    resolver: zodResolver(editAccountSchema),
    defaultValues: {
      firstName: profile.first_name ?? "",
      lastName: profile.last_name ?? "",
      phone: profile.phone ?? "",
    },
  });

  const onSubmit = (values: EditAccountFormValues) => {
    clearErrors("root.server");

    startTransition(async () => {
      try {
        const result = await updateProfileAction(values);

        if (!result.success) {
          setError("root.server", { message: getErrorMessage(result.error.code) });
          return;
        }

        router.refresh();
        toast.add({ title: "changed", description: "information changed successfully" });
      } catch {
        // unexpected error (e.g. network / createClient throw)
        setError("root.server", { message: "Something went wrong. Please try again." });
      }
    });
  };

  return (
    <form className="p-6 sm:p-8 flex flex-col gap-5 max-w-lg" onSubmit={handleSubmit(onSubmit)}>
      {/* First Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="firstName" className="bsm text-gray-900">
          First name
        </label>
        <input
          id="firstName"
          type="text"
          {...register("firstName")}
          placeholder="Your first name"
          className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
        />
        {errors.firstName && <p className="text-sm text-red-500">{errors.firstName.message}</p>}
      </div>

      {/* Last Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lastName" className="bsm text-gray-900">
          Last Name
        </label>
        <input
          id="lastName"
          {...register("lastName")}
          type="text"
          placeholder="Your last name"
          className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
        />
        {errors.lastName && <p className="text-sm text-red-500">{errors.lastName.message}</p>}
      </div>

      {/* Phone Number */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="bsm text-gray-900">
          Phone Number
        </label>
        <input
          id="phone"
          {...register("phone")}
          type="tel"
          placeholder="Your phone number"
          className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
        />
        {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
      </div>

      {/* Submit Button */}
      <div className="mt-2 flex flex-col gap-3">
        {errors.root?.server && (
          <p className="text-sm text-red-500">{errors.root.server.message}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-fit h-11 px-7 bg-primary text-white rounded-full bms hover:bg-hard-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

export default EtitAccountForm;
