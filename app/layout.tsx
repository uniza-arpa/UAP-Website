import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "University of Asia Pacific | UAP – Excellence in Higher Education",
  description:
    "University of Asia Pacific (UAP) is a premier private university in Bangladesh offering world-class undergraduate and postgraduate programs in Engineering, Business, Law, Architecture, Pharmacy, and Computer Science.",
  keywords: "UAP, University of Asia Pacific, Bangladesh university, admission 2026, engineering, architecture, law, business, pharmacy, computer science",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased bg-[#F1F5FA] text-[#0A1E3A]">
        {children}
      </body>
    </html>
  );
}
