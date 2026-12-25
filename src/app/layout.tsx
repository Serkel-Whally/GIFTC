import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GIFTC — Make every moment unforgettable",
    template: "%s | GIFTC",
  },
  description:
    "Create beautiful, personalised celebration pages. Share the love, collect wishes, and make every milestone unforgettable with GIFTC.",
  applicationName: "GIFTC",
  keywords: ["birthday", "celebration", "digital gifts", "birthday page", "GIFTC"],
  openGraph: {
    title: "GIFTC — Make every moment unforgettable",
    description: "A little page. A lot of love. Create a celebration worth remembering.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#100d18",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-center" richColors theme="dark" />
      </body>
    </html>
  );
}