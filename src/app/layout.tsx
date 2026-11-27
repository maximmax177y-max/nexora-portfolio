import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "NEXORA Digital Solutions | Built Beyond Expectations",
    template: "%s | NEXORA Digital Solutions"
  },
  description:
    "Independent web development for ambitious businesses. Websites, web applications, backend systems and custom dashboards.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "NEXORA Digital Solutions",
    description: "Built Beyond Expectations.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
