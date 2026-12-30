import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  imageSrc: string | null;
  title: string;
  productCount: number;
  href?: string;
}

const CategoryCard = ({ imageSrc, title, productCount, href = "#" }: CategoryCardProps) => {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center justify-center p-4 md:p-6 bg-white rounded-2xl border-2 border-transparent shadow-sm hover:shadow-md transition-all duration-300 hover:border-green-500 w-full h-44 md:h-52.5"
    >
      <div className="relative w-16 h-16 md:w-20 md:h-20 mb-3 md:mb-4 group-hover:-translate-y-1 transition-transform duration-300">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 80px, 80px"
          />
        ) : (
          <Image
            src="/images/default.png"
            alt={title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 80px, 80px"
          />
        )}
      </div>

      <div className="text-center">
        <h3 className="bgr font-bold text-gray-800 mb-1">{title}</h3>
        <p className="bsr text-gray-500">{productCount} Products</p>
      </div>
    </Link>
  );
};

export default CategoryCard;
