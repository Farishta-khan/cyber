import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import ChatAssistant from "@/components/ChatAssistant";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "SentinelAI | SEC_OPS_CENTER",
  description: "Next-generation AI-powered digital forensics and cybersecurity dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${robotoMono.variable} antialiased bg-gray-950 text-gray-100 min-h-screen flex flex-col font-sans`}>
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <ChatAssistant />
      </body>
    </html>
  );
}
