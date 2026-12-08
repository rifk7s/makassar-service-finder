import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Makassar Service Finder",
  description: "Cari layanan Kota Makassar: KTP, akta kelahiran, pengaduan, dan daftar sekolah.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-base text-slate-900">
        <header className="border-b border-slate-200">
          <div className="mx-auto max-w-[720px] px-4 py-4">
            <Link href="/" className="text-lg font-bold text-teal-800">
              Makassar Service Finder
            </Link>
          </div>
        </header>
        <div className="mx-auto max-w-[720px] px-4 py-8">{children}</div>
      </body>
    </html>
  );
}
