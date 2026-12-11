import "./globals.css";
import type {Metadata, Viewport} from "next";

export const metadata: Metadata = {
  title: "PRADA — The Art of Fragrance",
  description: "An invisible signature."
};
export const viewport: Viewport = {width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#080706"};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
