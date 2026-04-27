import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amplo.vercel.app"),
  title: {
    default: "Amplo — Operating system for the agentic enterprise",
    template: "%s · Amplo",
  },
  description:
    "Migrate your company from 100% human to 90/10 agentic. Digital employees do the work. Humans do the judgment. Audit-grade by default.",
  keywords: [
    "Amplo",
    "agentic enterprise",
    "AI agents",
    "digital employees",
    "autonomous workforce",
    "agent operating system",
    "A2A protocol",
  ],
  openGraph: {
    title: "Amplo — Operating system for the agentic enterprise",
    description:
      "From 100/0 to 90/10. Replace roles, not augment them. Audit-grade autonomous workforce.",
    url: "/",
    siteName: "Amplo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amplo — Operating system for the agentic enterprise",
    description:
      "Replace roles, not augment them. Audit-grade autonomous workforce.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col selection:bg-[var(--accent)] selection:text-black">
        {children}
      </body>
    </html>
  );
}
