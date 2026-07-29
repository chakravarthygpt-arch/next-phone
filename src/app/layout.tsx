import type { Metadata } from "next";
import { Figtree, Syne } from "next/font/google";
import { AppProvider } from "@/lib/store";
import { AuthGate } from "@/components/AuthGate";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "EchoLine — AI Customer Reminder Calls",
  description:
    "AI-powered customer reminder call platform with clients, templates, and campaigns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${figtree.variable} h-full`}>
      <body className="min-h-full antialiased">
        <AppProvider>
          <AuthGate>{children}</AuthGate>
        </AppProvider>
      </body>
    </html>
  );
}
