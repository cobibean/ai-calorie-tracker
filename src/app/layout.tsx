import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { ToastProvider } from "@/contexts/ToastContext";

export const metadata: Metadata = {
  title: "Calorie Tracker",
  description: "AI-powered meal calorie estimation. Type what you ate, get an instant estimate.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased pb-20 md:pb-0 md:pl-20">
        <ToastProvider>
          <main className="min-h-screen">
            {children}
          </main>
          <Navigation />
        </ToastProvider>
      </body>
    </html>
  );
}
