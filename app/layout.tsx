import React from "react";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import SiteChrome from "@/components/SiteChrome";
import "@/app/globals.css";
import { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ContentProvider } from "@/components/ContentProvider";
import { getSavedContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// Content edited in /admin is cached and refreshed on save (see /api/revalidate),
// with a periodic refresh as a safety net.
export const revalidate = 300;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("home");
}

// Load Montserrat for the entire application
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const savedContent = await getSavedContent();

  return (
    <html
      lang="en"
      className={`${montserrat.variable} overflow-x-clip`}
    >
      <body
        className="min-h-screen bg-[#081B3A] text-slate-100 flex flex-col font-sans relative overflow-x-clip"
        suppressHydrationWarning
      >
        <ContentProvider value={savedContent}>
        <SiteChrome>
          {children}
          <ToastContainer
            position="top-right"
            autoClose={4000}
            className="mt-16"
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            draggable
            theme="light"
          />
        </SiteChrome>
        </ContentProvider>
      </body>
    </html>
  );
}
