import Link from "next/link";

function NavigationMenu() {
  return (
    <nav className="hidden lg:flex items-center gap-8">
      <Link
        href="/"
        className="flex items-center gap-1 text-gray-9 bss font-medium hover:text-primary transition-colors"
      >
        Home
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </Link>
      <Link
        href="/products"
        className="flex items-center gap-1 text-gray-6 bss hover:text-primary transition-colors"
      >
        Shop
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </Link>
      <Link
        href="/pages"
        className="flex items-center gap-1 text-gray-6 bss hover:text-primary transition-colors"
      >
        Pages
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </Link>
      <Link
        href="/blog"
        className="flex items-center gap-1 text-gray-6 bss hover:text-primary transition-colors"
      >
        Blog
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </Link>
      <Link href="/about" className="text-gray-6 bss hover:text-primary transition-colors">
        About Us
      </Link>
    </nav>
  );
}

export default NavigationMenu;
