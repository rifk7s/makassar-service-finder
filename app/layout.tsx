import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

// Next.js loads the Font Awesome CSS above once. This stops the library from
// adding the same CSS again at runtime.
config.autoAddCss = false;

// Inter for body text and Poppins for headings, as in the Figma design.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Makassar Service Finder",
  description: "Cari layanan Kota Makassar: KTP, akta kelahiran, pengaduan, dan daftar sekolah.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-page font-sans text-base text-ink">
        <header className="border-t-4 border-b border-t-brand border-b-line bg-surface">
          <div className="mx-auto flex min-h-16 w-full max-w-page items-center px-4 md:px-6">
            <Link
              href="/"
              className="py-2 font-display text-lg font-semibold text-navy md:text-xl"
            >
              Makassar Service Finder
            </Link>
          </div>
        </header>

        <div className="mx-auto w-full max-w-page flex-1 px-4 py-6 md:px-6 md:py-8">
          {children}
        </div>

        <footer className="bg-navy">
          <div className="mx-auto flex w-full max-w-page flex-col gap-2 px-4 py-6 md:px-6">
            <p className="text-sm font-semibold text-white">
              Informasi diambil dari situs resmi instansi, cek tanggal &lsquo;Terakhir dicek&rsquo; di
              tiap layanan.
            </p>
            <p className="text-xs font-bold tracking-wide text-navy-muted">
              Bukan situs resmi pemerintah.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
