import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberQuiz | Next-Gen Learning",
  description: "A futuristic competitive quiz platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
