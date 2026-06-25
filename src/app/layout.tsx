import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { DevOpsBackdrop } from "@/components/DevOpsBackdrop";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Rajat Porwal | SRE, DevOps & Platform Engineering",
  description:
    "Professional portfolio of Rajat Porwal — SRE, DevOps, and Platform Engineering at Cloudera. CNCF speaker and cloud-native platform specialist.",
  keywords: [
    "Rajat Porwal",
    "DevOps",
    "SRE",
    "Kubernetes",
    "Cloudera",
    "KubeCon",
    "Cloud Native",
  ],
  authors: [{ name: "Rajat Porwal" }],
  openGraph: {
    title: "Rajat Porwal | SRE, DevOps & Platform Engineering",
    description:
      "Building resilient cloud-native platforms with Kubernetes, GitOps, and automation.",
    type: "website",
    images: ["/images/rajat-porwal.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-screen flex flex-col" suppressHydrationWarning>
        <DevOpsBackdrop />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
