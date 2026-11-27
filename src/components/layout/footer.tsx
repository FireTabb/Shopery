import Link from "next/link";

function Footer() {
  return (
    <footer className="w-full font-poppins mt-10">
      {/* --- Newsletter Section --- */}
      <div className="bg-gray-05 py-10 border-b border-gray-1">
        <div className="container mx-auto px-4 max-w-[1320px] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="lg:w-1/2">
            <h3 className="bms font-semibold text-gray-9 mb-2">Subscribe our Newsletter</h3>
            <p className="bss text-gray-4">
              Pelentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet
              elit eu magna.
            </p>
          </div>

          <div className="lg:w-1/2 flex flex-col sm:flex-row items-center justify-end gap-6 w-full">
            <div className="relative w-full max-w-[400px]">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bss px-6 py-3 rounded-full border border-gray-1 outline-none focus:border-primary text-gray-8 bg-white"
              />
              <button className="absolute right-1 top-1 bottom-1 bg-primary hover:bg-hard-primary text-white bss font-medium px-6 rounded-full transition-colors duration-200">
                Subscribe
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Social Icons */}
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-hard-primary transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Link>
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-hard-primary transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </Link>
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-hard-primary transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
                </svg>
              </Link>
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-hard-primary transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* --- Main Footer Section --- */}
      <div className="bg-gray-9 text-white py-16">
        <div className="container mx-auto px-4 max-w-[1320px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-4">
          {/* Logo & Contact */}
          <div className="lg:col-span-4 pr-4">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <svg className="w-6 h-6 fill-primary" viewBox="0 0 24 24">
                <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z" />
              </svg>
              <span className="text-2xl font-bold font-poppins text-white">Ecobazar</span>
            </Link>
            <p className="bss text-gray-4 mb-4">
              Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis dui, eget bibendum
              magna congue nec.
            </p>
            <div className="flex items-center gap-2 bss text-white font-medium">
              <span className="border-b border-gray-7 pb-1">(219) 555-0114</span>
              <span className="text-gray-4">or</span>
              <span className="border-b border-gray-7 pb-1">Proxy@gmail.com</span>
            </div>
          </div>

          {/* Links: My Account */}
          <div className="lg:col-span-2">
            <h4 className="bms font-semibold text-white mb-4">My Account</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Order History
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Links: Helps */}
          <div className="lg:col-span-2">
            <h4 className="bms font-semibold text-white mb-4">Helps</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Faqs
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Terms & Condition
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Links: Proxy */}
          <div className="lg:col-span-2">
            <h4 className="bms font-semibold text-white mb-4">Proxy</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Product
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Links: Categories */}
          <div className="lg:col-span-2">
            <h4 className="bms font-semibold text-white mb-4">Categories</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Fruit & Vegetables
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Meat & Fish
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Bread & Bakery
                </Link>
              </li>
              <li>
                <Link href="#" className="bss text-gray-4 hover:text-white transition-colors">
                  Beauty & Health
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- Bottom Bar (Copyright & Payment) --- */}
      <div className="bg-gray-9 border-t border-gray-8 py-6">
        <div className="container mx-auto px-4 max-w-[1320px] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="bss text-gray-4">Ecobazar eCommerce © 2021. All Rights Reserved</p>

          {/* Payment Methods (Placeholders using div/text for simplicity) */}
          <div className="flex items-center gap-2">
            <div className="bg-white px-2 py-1 rounded text-[10px] font-bold text-black flex items-center justify-center">
              Apple Pay
            </div>
            <div className="bg-white px-2 py-1 rounded text-[10px] font-bold text-blue-900 italic flex items-center justify-center">
              VISA
            </div>
            <div className="bg-white px-2 py-1 rounded text-[10px] font-bold text-orange-500 flex items-center justify-center">
              DISCOVER
            </div>
            <div className="bg-white px-2 py-1 rounded text-[10px] font-bold text-red-600 flex items-center justify-center">
              Mastercard
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
