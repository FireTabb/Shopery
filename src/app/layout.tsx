import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import ProductQuickViewProvider from "../features/products/components/product-quick-view/quick-view-contex/product-quick-view-provider";
import QueryProvider from "@/src/components/providers/query-provider";
import { Toaster } from "@/components/ui/toast";

const playfairDisplayHeading = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shopery.example.com"), // TODO: replace with the real domain before deploy
  title: {
    default: "Shopery — Fresh Vegetables & Groceries Online",
    template: "%s | Shopery",
  },
  description:
    "Shopery delivers farm-fresh vegetables, fruits, and everyday groceries straight to your door. Browse a curated selection, order online, and enjoy fast, reliable delivery.",
  keywords: [
    "Shopery",
    "fresh vegetables",
    "organic vegetables",
    "online grocery store",
    "farm fresh produce",
    "grocery delivery",
    "buy vegetables online",
    "fresh fruits",
    "healthy groceries",
  ],
  authors: [{ name: "Shopery" }],
  creator: "Shopery",
  publisher: "Shopery",
  applicationName: "Shopery",
  category: "shopping",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Shopery",
    title: "Shopery — Fresh Vegetables & Groceries Online",
    description:
      "Farm-fresh vegetables, fruits, and everyday groceries delivered to your door. Shop online with Shopery.",
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shopery — Fresh Vegetables & Groceries Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopery — Fresh Vegetables & Groceries Online",
    description: "Farm-fresh vegetables, fruits, and everyday groceries delivered to your door.",
    images: ["/og/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "font-poppins",
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        notoSans.variable,
        playfairDisplayHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <ProductQuickViewProvider>{children}</ProductQuickViewProvider>
        </QueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
