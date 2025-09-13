import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { auth } from "@/lib/auth";
import { AuthSessionProvider } from "@/components/providers/session-provider";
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
  title: "Habit Calendar - Construye hábitos que duren",
  description: "Calendario inteligente para tracking de hábitos con analytics, notificaciones y predicciones basadas en IA",
  keywords: ["hábitos", "tracking", "calendario", "productividad", "desarrollo personal"],
  authors: [{ name: "Habit Calendar Team" }],
  openGraph: {
    title: "Habit Calendar",
    description: "Tu asistente personal para construir hábitos consistentes",
    type: "website",
    locale: "es_ES",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthSessionProvider session={session}>
          {children}
        </AuthSessionProvider>
      </body>
    </html>
  );
}
