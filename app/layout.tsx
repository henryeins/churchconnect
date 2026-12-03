import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurchConnect | The City of God",
  description: "Attendance management for The Church of Pentecost, English Assembly Dodowa – The City of God.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
