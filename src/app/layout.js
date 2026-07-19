import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Cord — Build What Matters",
  description:
    "Cord is a full-stack software company that builds mobile apps, websites, AI tools, and digital products for businesses, schools, shops, and individuals worldwide.",
  keywords: [
    "software company",
    "mobile app development",
    "website development",
    "AI tools",
    "digital transformation",
  ],
  openGraph: {
    title: "Cord — Build What Matters",
    description:
      "We build the digital products that power your business online.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
