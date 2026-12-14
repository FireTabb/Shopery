"use client";

import { useFormContext } from "react-hook-form";
import { CheckoutFormValues } from "../../schema/checkout-schema";

function CheckoutPageBillingInfoForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  return (
    <div className="w-full lg:w-[60%] flex flex-col gap-6">
      {/* Billing Information Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h3 className="bxm text-gray-900 mb-6">Billing Information</h3>

        <div className="flex flex-col gap-5">
          {/* Name Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="firstName" className="bms text-gray-700">
                First Name
              </label>
              <input
                {...register("firstName", { required: true })}
                id="firstName"
                name="firstName"
                type="text"
                required
                placeholder="John"
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {errors.firstName && (
                <p className="text-sm text-red-500">{errors.firstName.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="lastName" className="bms text-gray-700">
                Last Name
              </label>
              <input
                {...register("lastName", { required: true })}
                id="lastName"
                name="lastName"
                type="text"
                required
                placeholder="Doe"
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {errors.lastName && <p className="text-sm text-red-500">{errors.lastName.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="Company" className="bms text-gray-700 text-nowrap overflow-hidden">
                Company Name <span className="bss text-gray-5">{"(optional)"}</span>
              </label>
              <input
                {...register("companyName")}
                id="companyName"
                name="companyName"
                type="text"
                placeholder="Your Company"
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {errors.companyName && (
                <p className="text-sm text-red-500">{errors.companyName.message}</p>
              )}
            </div>
          </div>

          {/* Contact Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="bms text-gray-700">
                Email Address
              </label>
              <input
                {...register("email", { required: true })}
                id="email"
                name="email"
                type="email"
                required
                placeholder="john@example.com"
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="bms text-gray-700">
                Phone Number
              </label>
              <input
                {...register("phone", { required: true })}
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+1 (555) 000-0000"
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
            </div>
          </div>

          {/* Address */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="address" className="bms text-gray-700">
              Street Address
            </label>
            <input
              {...register("streetAddress", { required: true })}
              id="streetAddress"
              name="streetAddress"
              type="text"
              required
              placeholder="123 Main St, Apt 4B"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
            {errors.streetAddress && (
              <p className="text-sm text-red-500">{errors.streetAddress.message}</p>
            )}
          </div>

          {/* City / State / Zip Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="country" className="bms text-gray-700">
                Country
              </label>
              <select
                {...register("country", { required: true })}
                id="country"
                name="country"
                required
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
              >
                <option value="">Select Country</option>
                <option value="us">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="ca">Canada</option>
              </select>

              {errors.country && <p className="text-sm text-red-500">{errors.country.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="city" className="bms text-gray-700">
                City
              </label>
              <input
                {...register("city", { required: true })}
                id="city"
                name="city"
                type="text"
                required
                placeholder="New York"
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {errors.city && <p className="text-sm text-red-500">{errors.city.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="zip" className="bms text-gray-700">
                Zip Code
              </label>
              <input
                {...register("zipCode", { required: true })}
                id="zipCode"
                name="zipCode"
                type="text"
                required
                placeholder="10001"
                className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {errors.zipCode && <p className="text-sm text-red-500">{errors.zipCode.message}</p>}
            </div>
          </div>

          {/* Additional Notes */}
          <div className="flex flex-col gap-1.5 mt-2">
            <label htmlFor="notes" className="bms text-gray-700">
              Order Notes (Optional)
            </label>
            <textarea
              {...register("orderNotes", { required: true })}
              id="orderNotes"
              name="orderNotes"
              rows={3}
              placeholder="Notes about your order, e.g. special notes for delivery."
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
            ></textarea>
            {errors.orderNotes && (
              <p className="text-sm text-red-500">{errors.orderNotes.message}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPageBillingInfoForm;
