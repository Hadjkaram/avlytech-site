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
  title: "AVLYTECH | Cybersécurité, Intelligence Artificielle, Sites & Apps, Consultance",
  description:
    "AVLYTECH accompagne les entreprises : cybersécurité stratégique, formation IA, création d'agents IA et conception d'IA en entreprise, développement de sites et applications, et consultance technologique.",
  icons: {
    icon: "/LOGO AVLYTECH.png",
    shortcut: "/LOGO AVLYTECH.png",
    apple: "/LOGO AVLYTECH.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-[#0b0e1a] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
