import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const description =
  "PhD student at KAIST working on human-centered evaluation of large language models: culturally-grounded benchmarks, cross-cultural bias and value alignment, and real-world LLM deployment.";

export const metadata: Metadata = {
  metadataBase: new URL("https://junhomyung.github.io"),
  title: "Junho Myung",
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Junho Myung",
    title: "Junho Myung",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Junho Myung",
    description,
    creator: "@JunhoMyung_",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900 font-sans">
        <NavBar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Junho Myung
        </footer>
      </body>
    </html>
  );
}
