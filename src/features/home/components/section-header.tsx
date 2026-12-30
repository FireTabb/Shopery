import Link from "next/link";

type ViewAllProps = {
  href: string;
  label?: string;
  header: string;
};

export function SectionHeader({ header, href, label = "View All" }: ViewAllProps) {
  return (
    <div className="flex w-full justify-between items-center mb-6 md:mb-10 gap-3">
      <h3 className="h5s xl:h3s min-w-0">{header}</h3>
      <Link href={href} className="text-primary bms group flex gap-2 shrink-0 items-center">
        {`${label}`}
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </span>
      </Link>
    </div>
  );
}
