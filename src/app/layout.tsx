import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manish Kumar - AI/ML Engineer & Full-Stack Developer",
  description: "Portfolio of Manish Kumar, AI/ML Engineer and Full-Stack Developer. Winner of IIT Delhi AI Hackathon. Specializing in machine learning, computer vision, and web development.",
  keywords: ["AI", "Machine Learning", "Full-Stack Developer", "React", "Python", "TensorFlow", "Computer Vision", "Web Development"],
  authors: [{ name: "Manish Kumar" }],
  creator: "Manish Kumar",
  publisher: "Manish Kumar",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://manish-kumar-portfolio.vercel.app",
    title: "Manish Kumar - AI/ML Engineer & Full-Stack Developer",
    description: "Portfolio of Manish Kumar, AI/ML Engineer and Full-Stack Developer. Winner of IIT Delhi AI Hackathon.",
    siteName: "Manish Kumar Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Manish Kumar Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manish Kumar - AI/ML Engineer & Full-Stack Developer",
    description: "Portfolio of Manish Kumar, AI/ML Engineer and Full-Stack Developer. Winner of IIT Delhi AI Hackathon.",
    images: ["/og-image.jpg"],
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#8b5cf6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
