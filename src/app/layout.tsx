import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ClientLayout } from "@/components/layout/ClientLayout";
import Script from "next/script";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Limitless Looks | Become Your Best Version",
  description:
    "Scientifically organized premium blueprints designed to help you optimize your appearance, confidence and self-improvement journey. Unlock your genetic potential with exclusive lookmaxing vaults.",
  keywords: [
    "lookmaxing",
    "hair maxxing",
    "jawline maxxing",
    "hunter eyes",
    "model face",
    "height maximization",
    "pale skin",
    "self improvement",
    "pdf blueprints"
  ],
  openGraph: {
    title: "Limitless Looks | Become Your Best Version",
    description: "Unlock your genetic potential with scientifically organized lookmaxing blueprints.",
    type: "website",
    locale: "en_IN",
    siteName: "Limitless Looks Vault"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#070707] text-white selection:bg-gold-primary selection:text-black">
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
