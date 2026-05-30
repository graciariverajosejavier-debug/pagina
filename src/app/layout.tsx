import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Álvaro Díaz | Discografía",
  description: "El pulso oscuro de Hato Rey convertido en música. Discografía completa de Álvaro Díaz — desde Hato Rey hasta OMAKASE.",
  keywords: ["Álvaro Díaz", "discografía", "Hato Rey", "OMAKASE", "SAYONARA", "Felicilandia", "hip-hop", "Puerto Rico", "reggaetón alternativo"],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${bebasNeue.variable} antialiased`}
        style={{ background: "#080808", color: "#f0f0f0" }}
      >
        {children}
      </body>
    </html>
  );
}
