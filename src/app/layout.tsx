import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EasyCalc - Minimalist Online Calculator",
    template: "%s | EasyCalc",
  },
  description: "Minimalist, fast, and privacy-focused online calculators. Mortgage, BMI, Currency, and more.",
  keywords: ["calculator", "online calculator", "mortgage calculator", "bmi calculator", "currency converter"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} min-h-screen bg-[var(--color-background-light)] font-sans antialiased text-[var(--color-text-main)]`}>
        {children}
      </body>
    </html>
  );
}
