import type { Metadata, Viewport } from "next";
import { Libre_Baskerville } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Akateeminen yhteiskunta ry",
    template: "%s – Akateeminen yhteiskunta ry",
  },
  description:
    "Akateeminen yhteiskunta ry edistää opiskelijoiden yhteisöllisyyttä sekä vaalii ja kehittää opiskelijakulttuuria ja akateemisia perinteitä Turussa.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fi" className={libreBaskerville.variable}>
      <body className="flex min-h-svh flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
