import type { Metadata } from "next";
import { Inter, Kaushan_Script, Poppins } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const script = Kaushan_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Velmurugan Fertilizer Company Firm – Unit II | Liquid Fertilizer & Biostimulant Manufacturing",
    template: "%s | Velmurugan Fertilizer Company Firm",
  },
  description:
    "Fertilizer manufacturer in Villupuram, Tamil Nadu with 50+ years of industry experience, expanding into liquid fertilizers and biostimulant products for domestic, Pan-India and international markets.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${script.variable} h-full bg-white`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
        <TopBar />
        <Header />
        <main className="flex-1 bg-white">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
