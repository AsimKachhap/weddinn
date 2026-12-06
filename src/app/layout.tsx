import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WeddInn | Wedding Photographer in Ranchi",
  description:
    "Editorial wedding photography in Ranchi and across Jharkhand. WeddInn captures intimate celebrations, pre-weddings and family stories.",
  keywords: [
    "wedding photographer Ranchi",
    "Ranchi wedding photography",
    "pre-wedding shoot Ranchi",
    "Jharkhand wedding photographer",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
