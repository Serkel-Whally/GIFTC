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
    "Create beautiful, personalised celebration pages for birthdays, weddings, graduations, anniversaries and every moment worth celebrating. No account required.",
  applicationName: "GIFTC",
  keywords: ["celebration pages", "wedding invitations", "birthday pages", "graduation", "anniversary", "memorial tribute", "digital invitations", "GIFTC"],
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