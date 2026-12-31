import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Text } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PopIn } from "@/components/PopIn";
import { SITE } from "@/lib/config";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const serif = DM_Serif_Text({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-dm-serif" });

const title = "Juma Shafara: data scientist and instructor";
const description =
  "Juma Shafara is a data scientist at Raising the Village and an instructor at DATAIDEA, in Uganda. Projects, courses, blog and CV.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | Juma Shafara" },
  description,
  openGraph: { type: "website", siteName: "Juma Shafara" },
  twitter: { card: "summary_large_image", creator: "@juma_shafara" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0E" },
    { media: "(prefers-color-scheme: light)", color: "#ECEFE8" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <PopIn />
      </body>
    </html>
  );
}
