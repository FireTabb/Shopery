import Image from "next/image";
import Link from "next/link";
import { Leaf, User, MessageSquare, ArrowRight } from "lucide-react";

interface BlogCardProps {
  imageUrl: string;
  day: string;
  month: string;
  category: string;
  author: string;
  commentsCount: number;
  title: string;
  href: string;
}

function BlogCard({
  imageUrl,
  day,
  month,
  category,
  author,
  commentsCount,
  title,
  href,
}: BlogCardProps) {
  return (
    /* 1. اضافه کردن کلاس group به والد اصلی */
    <article className="group flex flex-col w-full max-w-106 bg-white rounded-md overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      {/* بخش تصویر */}
      <div className="relative w-full h-62.5 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          /* 2. اضافه کردن کلاس‌های transition و scale برای افکت زوم */
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* بج تاریخ */}
        <div className="absolute bottom-4 left-4 bg-white rounded shadow-sm flex flex-col items-center justify-center w-14 h-14 z-10">
          <span className="text-xl font-bold text-slate-800 leading-none">{day}</span>
          <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-1">
            {month}
          </span>
        </div>
      </div>

      {/* بخش محتوا */}
      <div className="p-6 flex flex-col grow">
        {/* متادیتا */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Leaf className="w-4 h-4" />
            <span>{category}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4" />
            <span>By {author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4" />
            <span>{commentsCount} Comments</span>
          </div>
        </div>

        {/* عنوان */}
        {/* 3. اضافه کردن transition-colors و group-hover:text-green-600 */}
        <h3 className="mt-4 text-[17px] font-semibold text-slate-800 leading-relaxed line-clamp-2 transition-colors duration-300 group-hover:text-green-600">
          {title}
        </h3>

        {/* لینک ادامه مطلب */}
        <Link
          href={href}
          className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-bold text-green-600 hover:text-green-700 transition-colors group/link"
        >
          Read More
          {/* با اضافه شدن group به کل کارت، این فلش هم وقتی روی کل کارت hover شود حرکت می‌کند */}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;
