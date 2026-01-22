import type { Metadata } from "next";
import "./globals.scss";
import "./styles/main.scss";

export const metadata: Metadata = {
  title: "Digital-разработка: iCORP",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/fontawesome-all.min.css" />
        <noscript>
          <link rel="stylesheet" href="/noscript.css" />
        </noscript>
      </head>
      <body className="is-preload">{children}</body>
    </html>
  );
}
