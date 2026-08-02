import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karan Nagra | Senior Software Engineer",
  description:
    "Senior Software Engineer specializing in Android development and backend engineering with Kotlin & Spring Boot. Building scalable, production-grade software.",
  keywords: ["Software Engineer", "Android Developer", "Kotlin", "Spring Boot", "System Design"],
  authors: [{ name: "Karan Nagra" }],
  openGraph: {
    title: "Karan Nagra | Senior Software Engineer",
    description: "Building scalable, production-grade software for millions of users.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Nagra | Senior Software Engineer",
    description: "Building scalable, production-grade software for millions of users.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
