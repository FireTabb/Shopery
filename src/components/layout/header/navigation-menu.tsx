"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

function NavigationMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="lg:hidden flex items-center justify-center text-gray-9"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-8">
        <Link
          href="/"
          className="flex items-center gap-1 text-gray-9 bss font-medium hover:text-primary transition-colors"
        >
          Home
        </Link>
        <Link
          href="/products"
          className="flex items-center gap-1 text-gray-6 bss hover:text-primary transition-colors"
        >
          Shop
        </Link>
        {/* <Link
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
        </Link> */}
        <Link href="/about" className="text-gray-6 bss hover:text-primary transition-colors">
          About Us
        </Link>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={close} aria-hidden="true" />
          <div className="absolute left-0 top-0 h-full w-64 max-w-[80vw] bg-white shadow-xl p-6 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="bms text-gray-9">Menu</span>
              <button type="button" aria-label="Close menu" onClick={close} className="text-gray-9">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={close}
                className="text-gray-9 bss font-medium hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={close}
                className="text-gray-6 bss hover:text-primary transition-colors"
              >
                Shop
              </Link>
              <Link
                href="/about"
                onClick={close}
                className="text-gray-6 bss hover:text-primary transition-colors"
              >
                About Us
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

export default NavigationMenu;
