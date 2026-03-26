import type { Metadata } from "next";
import { ColorSchemeScript } from "@mantine/core";
import Providers from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brewery Explorer",
  description: "Browse breweries in LA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
