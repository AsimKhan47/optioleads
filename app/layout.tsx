import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar"; // ✅ global navbar

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "OptioLeads",
  description: "OptioLeads",
  icons: {
    icon: "/images/favicon.svg", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} font-sans antialiased bg-white text-black`}
      >
        {/* ✅ Global Navbar */}
        <Navbar />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
