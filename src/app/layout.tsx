import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "AVLYTECH | Cybersécurité, Intelligence Artificielle, Développement & Consultance",
  description:
    "AVLYTECH accompagne les entreprises et institutions : cybersécurité stratégique, formation et agents IA, conception d'IA en entreprise, développement de sites et applications, et consultance technologique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-[#0a0f14] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
