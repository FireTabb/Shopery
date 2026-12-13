function CheckoutPageOrderSummary() {
  return (
    <div className="w-full lg:w-[40%] shrink-0 flex flex-col gap-6">
      {/* Order Summary Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h3 className="bxm text-gray-900 mb-6">Order Summary</h3>

        {/* Ordered Products List */}
        <div className="flex flex-col gap-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
          {/* TODO: Map through your orderItems array here */}
          {orderItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain mix-blend-multiply p-1.5"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <span className="bmr text-gray-900 font-medium line-clamp-1">{item.title}</span>
                <span className="bsr text-gray-500">Qty: {item.quantity}</span>
              </div>
              <span className="bms text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <hr className="border-gray-100 mb-6" />

        {/* Price Breakdown */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="bmr text-gray-500">Subtotal:</span>
            {/* TODO: Replace with calculated subtotal */}
            <span className="bms text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="bmr text-gray-500">Shipping:</span>
            <span className="bms text-gray-900">
              {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="bmr text-gray-500">Discount:</span>
            {/* TODO: Replace with calculated discount */}
            <span className="bms text-red-500">-${discount.toFixed(2)}</span>
          </div>
        </div>

        <hr className="border-gray-100 mb-4" />

        {/* Final Total */}
        <div className="flex justify-between items-center mb-2">
          <span className="bms text-gray-900">Total:</span>
          {/* TODO: Replace with final calculated total */}
          <span className="bxm text-primary">${finalTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Method Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h3 className="bxm text-gray-900 mb-6">Payment Method</h3>

        {/* TODO: Add state to control selected payment method */}
        <div className="flex flex-col gap-3 mb-8">
          {/* Option 1: Credit Card */}
          <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-primary transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="payment"
                value="card"
                className="w-4 h-4 text-primary accent-primary"
                defaultChecked
              />
              <span className="bmr text-gray-900 font-medium">Credit Card</span>
            </div>
            <CreditCard className="w-5 h-5 text-gray-400" />
          </label>

          {/* Option 2: PayPal */}
          <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-primary transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="payment"
                value="paypal"
                className="w-4 h-4 text-primary accent-primary"
              />
              <span className="bmr text-gray-900 font-medium">PayPal</span>
            </div>
            <Wallet className="w-5 h-5 text-gray-400" />
          </label>

          {/* Option 3: Cash on Delivery */}
          <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-primary transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="payment"
                value="cod"
                className="w-4 h-4 text-primary accent-primary"
              />
              <span className="bmr text-gray-900 font-medium">Cash on Delivery</span>
            </div>
            <Banknote className="w-5 h-5 text-gray-400" />
          </label>
        </div>

        {/* Place Order Button */}
        <button
          type="button"
          // TODO: Add handler to submit order
          className="w-full h-14 bg-primary text-white rounded-full bms flex items-center justify-center gap-2 hover:bg-hard-primary transition-all shadow-lg shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Place Order
          <Lock className="w-4 h-4" />
        </button>

        <p className="btr text-center text-gray-400 mt-4 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          Secure Checkout
        </p>
      </div>
    </div>
  );
}

export default CheckoutPageOrderSummary;
