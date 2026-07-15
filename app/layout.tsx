import type { Metadata } from "next";
import "./globals.css";
import "./fonts.css";

export const metadata: Metadata = {
  title: "Vishal Chauhan | Data, AI & Strategy",
  description: "Portfolio of Vishal Chauhan — data analyst, startup founder and AI enthusiast.",
  keywords: ["Vishal Chauhan", "data analyst", "business analyst", "AI", "product strategy"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
