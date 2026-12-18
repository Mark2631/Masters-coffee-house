import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Master's Coffee House & Bakery | Meru, Kenya",
    template: "%s | Master's Coffee House & Bakery"
  },
  description: "Good coffee, bakery favourites, cakes and kitchen classics at Master's Coffee House & Bakery on Njuri Ncheke Street, Meru. Explore the menu and order on WhatsApp.",
  applicationName: "Master's Coffee House & Bakery",
  openGraph: {
    title: "Master's Coffee House & Bakery | Meru",
    description: "Freshly brewed coffee, bakery favourites and a table for everyone in Meru.",
    type: "website",
    locale: "en_KE",
    siteName: "Master's Coffee House & Bakery"
  },
  twitter: {
    card: "summary_large_image",
    title: "Master's Coffee House & Bakery | Meru",
    description: "Coffee, bakery, cakes and kitchen favourites in Meru."
  },
  icons: { icon: "/masters-mark.svg" },
  metadataBase: new URL("https://masters-coffee-house.vercel.app")
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2b1a12"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
