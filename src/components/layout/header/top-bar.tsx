import Link from "next/link";

function TopBar() {
  return (
    <div className="bg-gray-05 border-b border-gray-1 hidden sm:block">
      <div className="container mx-auto max-w-330 px-4 py-2 flex justify-between items-center gap-2">
        <div className="flex items-center gap-2 w-1/3 text-gray-6 bts min-w-0">
          <svg
            className="w-4 h-4 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
          <span className="truncate">
            <span className="hidden md:inline">Store Location: </span>
            Lincoln- 344, Illinois, Chicago, USA
          </span>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 shrink-0 w-1/3">
          <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
          <span className="text-[22px] font-bold text-gray-9 font-poppins tracking-tight">
            Shopery
          </span>
        </Link>

        {/* Phone */}
        <div className="hidden xl:flex items-center gap-2 justify-end text-gray-9 bss font-mibold w-1/3">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.27-5.13-3.576-6.4-6.4l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
            />
          </svg>
          <span>(219) 555-0114</span>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
