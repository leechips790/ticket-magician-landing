import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ticket Magician | Turn Your Unused Season Tickets Into Cash",
  description: "Atlanta's premier season ticket monetization service. We sell your unused Hawks, Braves, and Falcons tickets while you earn passive income with 70/30 profit sharing.",
  keywords: "Atlanta season tickets, Hawks tickets, Braves tickets, Falcons tickets, ticket broker, passive income",
  openGraph: {
    title: "Ticket Magician | Turn Your Unused Season Tickets Into Cash",
    description: "We sell your unused season tickets. You earn passive income. 70/30 profit share.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
