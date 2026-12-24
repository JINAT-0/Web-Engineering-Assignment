import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "StudyMate – University Student Task Management System",
    template: "%s | StudyMate",
  },
  description:
    "Plan Smart. Study Better. Stay Ahead. An original academic studio workspace for university students to organize assignments, deadlines, and progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="font-sans antialiased bg-[#F6F7F4] text-[#112A26]">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
