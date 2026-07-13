import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TeachRoute | International Teaching Jobs",
  description: "Find international teaching jobs and manage the complete recruitment process with TeachRoute.",
  icons: {
    icon: "/brand/teachroute-icon.svg",
    shortcut: "/brand/teachroute-icon.svg",
    apple: "/brand/teachroute-icon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
