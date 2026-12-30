import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://ashraful-alam-uiux.github.io/my-portfolio/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Md. Ashraful Alam — UI/UX Designer",
  description:
    "UI/UX designer in Dhaka, Bangladesh, focused on e-commerce and brand landing pages that turn visitors into customers. Figma, wireframing, prototyping, and user research.",
  keywords: [
    "UI/UX Designer",
    "Ashraful Alam",
    "Landing Page Design",
    "E-commerce Design",
    "Figma",
    "Dhaka",
    "Bangladesh",
  ],
  authors: [{ name: "Md. Ashraful Alam" }],
  openGraph: {
    title: "Md. Ashraful Alam — UI/UX Designer",
    description:
      "E-commerce and brand landing pages that turn visitors into customers. Based in Dhaka, Bangladesh, open to freelance projects.",
    url: siteUrl,
    siteName: "Ashraful Alam — Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Ashraful Alam — UI/UX Designer",
    description:
      "E-commerce and brand landing pages that turn visitors into customers.",
  },
  icons: {
    // Prefix with the Pages basePath when set, so the favicon resolves
    // both locally ("/favicon.svg") and on GitHub Pages.
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
