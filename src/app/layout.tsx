import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haunted Gallery — Your Halloween party photos, delivered as a haunted experience",
  description:
    "A spooky photo gallery for Halloween events. Browse the photos, vote for the best costume, sign the Book of the Dead — and beware the moon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pirata+One&family=Inter:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-crypt text-bone font-body antialiased">{children}</body>
    </html>
  );
}
