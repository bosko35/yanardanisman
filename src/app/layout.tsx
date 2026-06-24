import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const roboto = Roboto({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: "Yanar Hukuk | Bolu Hukuk Bürosu",
  description: "Bolu'da hukuki danışmanlık ve temsil hizmetleri sunan profesyonel hukuk bürosu. Ceza, aile, ticaret, icra, iş ve idare hukuku alanlarında uzman avukatlarımızla yanınızdayız.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${roboto.variable} font-sans bg-[#f9f7f3] min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
