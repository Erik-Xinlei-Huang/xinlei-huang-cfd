import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateMetadata(): Metadata {
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://xinlei-huang-cfd.huiningcui1.chatgpt.site";

  return {
    title: {
      default: "Xinlei Huang — Computational Fluid Dynamics",
      template: "%s · Xinlei Huang",
    },
    description:
      "Computational fluid dynamics research spanning respiratory airflow, particle transport, therapeutic pressure, and heat transfer.",
    authors: [{ name: "Xinlei Huang" }],
    creator: "Xinlei Huang",
    openGraph: {
      type: "website",
      title: "Xinlei Huang — Computational Fluid Dynamics",
      description:
        "Mechanical engineering applied to respiratory flow, particles, pressure, and heat.",
      siteName: "Xinlei Huang — Research Portfolio",
      locale: "en_AU",
      alternateLocale: ["zh_CN"],
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "Xinlei Huang — Computational Fluid Dynamics · Respiratory Flow",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Xinlei Huang — Computational Fluid Dynamics",
      description:
        "Mechanical engineering applied to respiratory flow, particles, pressure, and heat.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
