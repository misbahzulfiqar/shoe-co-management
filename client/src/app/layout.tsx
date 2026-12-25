import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shoe Co",
  description: "Shoe Co retail POS",
  icons: {
    icon: "/shoe-co-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
