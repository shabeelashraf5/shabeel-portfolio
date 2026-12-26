import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A Day in the World of Shabeel | Mohamed Shabeel Ashraf",
  description:
    "Interactive 3D Developer Portfolio for Mohamed Shabeel Ashraf — Full Stack Developer | AI Application Developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased dark`}
    >
      <body className="h-full w-full overflow-hidden bg-[#040811] text-[#F4F8FF]">
        {children}
      </body>
    </html>
  );
}
