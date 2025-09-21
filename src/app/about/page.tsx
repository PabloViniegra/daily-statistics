import { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AboutFeatures } from "@/components/about/about-features";
import { AboutTeam } from "@/components/about/about-team";
import { AboutTechnologies } from "@/components/about/about-technologies";

export const metadata: Metadata = {
  title: "Acerca de - Plataforma de Estadísticas Diarias | Visualización de Datos",
  description: "Descubre nuestra plataforma de visualización de estadísticas diarias. Tecnología moderna, gráficos interactivos y análisis de datos en tiempo real. Conoce al equipo y tecnologías detrás del proyecto.",
  keywords: ["estadísticas diarias", "visualización de datos", "gráficos interactivos", "dashboard", "analytics", "Next.js", "React", "TypeScript"],
  authors: [{ name: "Equipo de Estadísticas Diarias" }],
  creator: "Estadísticas Diarias",
  publisher: "Estadísticas Diarias",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Acerca de - Plataforma de Estadísticas Diarias",
    description: "Plataforma moderna de visualización de datos con gráficos interactivos y análisis en tiempo real.",
    url: "/about",
    siteName: "Estadísticas Diarias",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-about.jpg",
        width: 1200,
        height: 630,
        alt: "Plataforma de Estadísticas Diarias - Acerca de",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acerca de - Plataforma de Estadísticas Diarias",
    description: "Plataforma moderna de visualización de datos con gráficos interactivos y análisis en tiempo real.",
    images: ["/twitter-about.jpg"],
    creator: "@estadisticas_diarias",
  },
  alternates: {
    canonical: "/about",
    languages: {
      "es-ES": "/about",
      "en-US": "/en/about",
    },
  },
};

export default function AboutPage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Estadísticas Diarias",
    "description": "Plataforma moderna de visualización de datos y estadísticas diarias con gráficos interactivos",
    "url": "https://estadisticas-diarias.com",
    "logo": "https://estadisticas-diarias.com/logo.png",
    "foundingDate": "2024",
    "founders": [
      {
        "@type": "Person",
        "name": "Pablo Viniegra Picazo",
        "jobTitle": "Fullstack Developer"
      }
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "contacto@estadisticas-diarias.com"
    },
    "sameAs": [
      "https://github.com/estadisticas-diarias",
      "https://twitter.com/estadisticas_diarias"
    ]
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Estadísticas Diarias",
    "description": "Plataforma web para visualización interactiva de estadísticas y datos en tiempo real",
    "url": "https://estadisticas-diarias.com",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web Browser",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "EUR"
    },
    "featureList": [
      "Visualización de datos interactiva",
      "Gráficos en tiempo real",
      "Dashboard responsivo",
      "Múltiples tipos de gráficos",
      "Análisis de tendencias",
      "Exportación de datos"
    ],
    "screenshot": "https://estadisticas-diarias.com/screenshot.png"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema),
        }}
      />

      <main className="container mx-auto px-4 py-8 space-y-16">
        <AboutHero />
        <AboutFeatures />
        <AboutTechnologies />
        <AboutTeam />
      </main>
    </>
  );
}