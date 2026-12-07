import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy 18th Birthday Kunju ♥",
  description:
    "A personal 18th birthday keepsake made with love by Dilu for Kunju — our memories, little moments, and everything we are.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fff8f5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Gochi+Hand&family=Great+Vibes&family=Inter:wght@800;900&family=Italiana&family=Monsieur+La+Doulaise&family=Outfit:wght@300;400;500;600&family=Pinyon+Script&family=Pixelify+Sans:wght@500;700&family=Quicksand:wght@500;600;700&family=Sue+Ellen+Francisco&family=Yellowtail&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
