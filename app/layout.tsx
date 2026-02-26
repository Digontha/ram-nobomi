import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "শ্রী রাম নবমী ও হনুমান জয়ন্তী মহোৎসব",
  description:
    " শ্রী রাম নবমী ও হনুমান জয়ন্তী মহোৎসবের অফিসিয়াল ওয়েবসাইট। এখানে আপনি ইভেন্টের বিস্তারিত তথ্য, সময়সূচী, এবং অন্যান্য আপডেট পেতে পারেন।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hindSiliguri.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}