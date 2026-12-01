import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PhysicsVerse — Explore Physics",
  description: "Belajar fisika dengan cara yang lebih hidup melalui materi, video, simulasi, dan kuis interaktif.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
