import { Suspense } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


// main font 
const vazirmatn = localFont({
  src: "./fonts/vazirmatn-master/Vazirmatn[wght].woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-vazirmatn",
});

// Ario font family
const ario1 = localFont({
  src: "./fonts/Ario/Ario-Dots1.woff2",
  display: "swap",
  variable: "--font-ario-1",
});

const ario2 = localFont({
  src: "./fonts/Ario/Ario-Dots2.woff2",
  display: "swap",
  variable: "--font-ario-2",
});

const ario3 = localFont({
  src: "./fonts/Ario/Ario-Dots3.woff2",
  display: "swap",
  variable: "--font-ario-3",
});

const ario4 = localFont({
  src: "./fonts/Ario/Ario-Dots4.woff2",
  display: "swap",
  variable: "--font-ario-4",
});

export const metadata: Metadata = {
  title: "Job Task Manager",
  description: "مدیریت وظایف و کارها",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn(vazirmatn.variable, ario1.variable, ario2.variable, ario3.variable, ario4.variable, "font-sans", geist.variable)}
    >
      <body className="px-2">
        
      <Suspense fallback={<div className="h-16 border-b-2 border-gray-200" />}>
          <Navbar />
        </Suspense>

        {children}
        
        </body>
    </html>
  );
}
