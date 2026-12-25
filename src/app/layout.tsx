import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import InstallBanner from "./components/InstallBanner";


const montserrat = Montserrat({
  subsets: ["cyrillic", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Mante — Горячие домашние блюда",
  description: "Свежие горячие домашние обеды каждый день с доставкой в Астане.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${montserrat.variable} ${inter.variable}`}>
      <body className={`${montserrat.variable} ${inter.variable}`}>
  <InstallBanner />
  {children}
</body>
    </html>
  );
}
