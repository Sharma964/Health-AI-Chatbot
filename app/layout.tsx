import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: {
    default: "AI System",
    template: "%s | AI System",
  },
  description: "AI chat and email system",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}