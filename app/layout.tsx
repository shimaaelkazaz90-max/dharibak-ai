import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ضَريبك AI | Your Tax. Your Clarity.",
  description: "Tax Relief Intelligence & Policy Insights Platform.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
