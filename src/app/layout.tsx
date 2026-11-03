import type { ReactNode } from "react";
import "./globals.scss";

export const metadata = { title: "Stellwerk" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
