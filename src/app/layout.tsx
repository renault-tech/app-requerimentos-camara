import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SCRIPT_TEMA_INICIAL } from "@/lib/tema";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Requerimentos da Câmara · Prefeitura de Cataguases",
  description:
    "Plataforma de acompanhamento dos requerimentos enviados pela Câmara Municipal ao Gabinete do Prefeito e distribuídos às secretarias.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C1D33",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Conexão com o Supabase já aberta quando a página precisa dele (sessão, avisos ao vivo). */}
        {process.env.NEXT_PUBLIC_SUPABASE_URL && <link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL} crossOrigin="anonymous" />}
        {/* Aplica o tema salvo (ou o do sistema) antes da pintura, sem piscar. */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA_INICIAL }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {/* Lente do "liquid glass": distorce o fundo atrás de itens em vidro (só Chromium; nos demais navegadores vale o desfoque simples). */}
        <svg className="lg-svg" width="0" height="0" aria-hidden focusable="false">
          <filter id="lente-liquida" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.018 0.026" numOctaves="2" seed="7" result="ruido" />
            <feGaussianBlur in="ruido" stdDeviation="1.6" result="suave" />
            <feDisplacementMap in="SourceGraphic" in2="suave" scale="34" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
