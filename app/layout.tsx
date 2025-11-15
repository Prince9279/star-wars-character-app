import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "@/styles/globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/app/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Star Wars Characters",
  description: "Explore the characters from the Star Wars universe using the SWAPI API",
    generator: 'v0.app'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
