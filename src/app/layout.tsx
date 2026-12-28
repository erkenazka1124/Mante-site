import type { Metadata } from "next";
import { Inter } from "next/font/google";
import InstallBanner from "./components/InstallBanner";

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "MANTÈ — Горячие домашние блюда",
  description: "Свежие горячие домашние обеды каждый день с доставкой в Астане.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={inter.variable}
      style={{ "--font-heading": "var(--font-body)" } as React.CSSProperties}
    >
      <body className={inter.variable} style={{ margin: 0, background: "#10110f" }}>
        <InstallBanner />
        {children}
      </body>
    </html>
  );
}