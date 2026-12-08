import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ضَريبك AI | Your Tax. Your Clarity.", description: "منظومة ذكية لفهم التيسيرات الضريبية وقياس عوائق الوصول إليها." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
