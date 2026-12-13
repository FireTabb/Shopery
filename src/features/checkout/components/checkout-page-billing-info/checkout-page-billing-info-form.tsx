"use client"

function CheckoutPageBillingInfoForm() {
  return (
    <div className="w-full lg:w-[60%] bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
      <h3 className="bxm text-gray-900 mb-6 flex items-center gap-2">Billing Information</h3>

      {/* TODO: Connect this form to your state management or react-hook-form */}
      <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        {/* Name Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="firstName" className="bms text-gray-700">
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="John"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lastName" className="bms text-gray-700">
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="Doe"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Contact Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="bms text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="john@example.com"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="bms text-gray-700">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Address */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="address" className="bms text-gray-700">
            Street Address
          </label>
          <input
            id="address"
            type="text"
            placeholder="123 Main St, Apt 4B"
            className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
        </div>

        {/* City / State / Zip Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="country" className="bms text-gray-700">
              Country
            </label>
            <select
              id="country"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
            >
              <option value="">Select Country</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="city" className="bms text-gray-700">
              City
            </label>
            <input
              id="city"
              type="text"
              placeholder="New York"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="zip" className="bms text-gray-700">
              Zip Code
            </label>
            <input
              id="zip"
              type="text"
              placeholder="10001"
              className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Additional Notes */}
        <div className="flex flex-col gap-1.5 mt-2">
          <label htmlFor="notes" className="bms text-gray-700">
            Order Notes (Optional)
          </label>
          <textarea
            id="notes"
            rows={3}
            placeholder="Notes about your order, e.g. special notes for delivery."
            className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
          ></textarea>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPageBillingInfoForm;
