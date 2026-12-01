import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { siteConfig } from "@/lib/site.config";

const { brand, theme, indexable } = siteConfig;

export const metadata: Metadata = {
  title: { default: `${brand.name} | Studio de unhas`, template: `%s | ${brand.short}` },
  description: brand.description,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: brand.name,
    description: brand.description,
    type: "website",
    locale: "pt_BR",
    siteName: brand.name,
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: theme.cream,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const vars = {
    "--c-cream": theme.cream,
    "--c-nude": theme.nude,
    "--c-rose": theme.rose,
    "--c-copper": theme.copper,
    "--c-brown": theme.brown,
  } as CSSProperties;

  return (
    <html lang="pt-BR" style={vars}>
      <body>
        <a
          href="#conteudo"
          className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brown focus:px-4 focus:py-3 focus:text-cream"
        >
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
