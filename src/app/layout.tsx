import type { Metadata } from "next";
import { Geist, Geist_Mono, Raleway } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const raleway = Raleway({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://estadisticas-diarias.com"),
  title: {
    default: "Estadísticas Diarias | Plataforma de Visualización de Datos",
    template: "%s | Estadísticas Diarias"
  },
  description: "Plataforma líder de visualización de datos y estadísticas diarias. Crea dashboards interactivos, analiza métricas en tiempo real y toma decisiones empresariales basadas en datos.",
  keywords: [
    "estadísticas diarias",
    "visualización de datos",
    "dashboard",
    "analytics",
    "business intelligence",
    "gráficos interactivos",
    "métricas",
    "KPIs",
    "reporting",
    "data visualization"
  ],
  authors: [
    { name: "Estadísticas Diarias Team", url: "https://estadisticas-diarias.com" }
  ],
  creator: "Estadísticas Diarias",
  publisher: "Estadísticas Diarias",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
    yahoo: "yahoo-site-verification-code",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://estadisticas-diarias.com",
    siteName: "Estadísticas Diarias",
    title: "Estadísticas Diarias | Plataforma de Visualización de Datos",
    description: "Plataforma líder de visualización de datos y estadísticas diarias. Dashboards interactivos y analytics en tiempo real.",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Estadísticas Diarias - Plataforma de Visualización de Datos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@estadisticas_diarias",
    creator: "@estadisticas_diarias",
    title: "Estadísticas Diarias | Plataforma de Visualización de Datos",
    description: "Plataforma líder de visualización de datos y estadísticas diarias.",
    images: ["/twitter-default.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/apple-touch-icon-precomposed.png",
    },
  },
  manifest: "/site.webmanifest",
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Estadísticas Diarias",
    "application-name": "Estadísticas Diarias",
    "msapplication-TileColor": "#000000",
    "theme-color": "#000000",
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
        className={`${geistSans.variable} ${geistMono.variable} ${raleway.variable} antialiased`}
      >
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
