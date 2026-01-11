import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/theme-context";
import { config } from "@/config";
import { Analytics } from "@/components/analytics";
import { ThemeColors } from "@/components/theme-colors";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: config.meta.title,
  description: config.meta.description,
  keywords: config.meta.keywords,
  authors: [{ name: config.meta.author }],
  openGraph: {
    title: config.meta.title,
    description: config.meta.description,
    url: config.site.url,
    siteName: config.site.title,
    images: [config.meta.ogImage],
    locale: config.site.language,
    type: "website",
  },
};

// Script to prevent theme flash and layout shift
const initScript = `
  (function() {
    try {
      // Theme
      var theme = localStorage.getItem('directory-lite-theme');
      if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      }
      // Always show scrollbar to prevent layout shift
      document.documentElement.style.overflowY = 'scroll';
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <ThemeColors />
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
