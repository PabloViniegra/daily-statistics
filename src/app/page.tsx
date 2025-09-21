import { Suspense } from "react";
import { Metadata } from "next";
import RSCStatistics from "@/components/server/rsc-statistics";
import { StatisticCardSkeleton } from "@/components/ui/statistic-card-skeleton";

export const metadata: Metadata = {
  title: "Dashboard de Estadísticas Diarias | Visualización de Datos en Tiempo Real",
  description: "Explora estadísticas diarias con gráficos interactivos y dashboards en tiempo real. Plataforma de análisis de datos con visualizaciones avanzadas para tomar decisiones empresariales informadas.",
  keywords: [
    "estadísticas diarias",
    "dashboard interactivo",
    "visualización de datos",
    "gráficos en tiempo real",
    "analytics",
    "business intelligence",
    "métricas empresariales",
    "análisis de datos",
    "reporting",
    "KPIs"
  ],
  authors: [{ name: "Estadísticas Diarias Team" }],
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
    title: "Dashboard de Estadísticas Diarias | Visualización de Datos",
    description: "Explora datos con gráficos interactivos y análisis en tiempo real. La mejor plataforma para visualizar estadísticas empresariales.",
    url: "/",
    siteName: "Estadísticas Diarias",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Dashboard de Estadísticas Diarias - Visualización de Datos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dashboard de Estadísticas Diarias",
    description: "Plataforma de visualización de datos con gráficos interactivos y analytics en tiempo real.",
    images: ["/twitter-home.jpg"],
    creator: "@estadisticas_diarias",
  },
  alternates: {
    canonical: "/",
    languages: {
      "es-ES": "/",
      "en-US": "/en",
    },
  },
};

function StatisticsSkeletonGrid() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="h-12 bg-accent animate-pulse rounded-md mb-8 mx-auto max-w-md"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <StatisticCardSkeleton key={`skeleton-${index}`} />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Estadísticas Diarias",
    "description": "Plataforma líder de visualización de datos y estadísticas diarias con dashboards interactivos",
    "url": "https://estadisticas-diarias.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://estadisticas-diarias.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "mainEntity": {
      "@type": "WebApplication",
      "name": "Dashboard de Estadísticas Diarias",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web Browser",
      "description": "Dashboard interactivo para visualización de datos y análisis de métricas empresariales",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "EUR"
      }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": "https://estadisticas-diarias.com"
      }
    ]
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Estadísticas Diarias",
    "url": "https://estadisticas-diarias.com",
    "logo": "https://estadisticas-diarias.com/logo.png",
    "description": "Plataforma de visualización de datos y business intelligence",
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <main className="mx-1 my-2 flex flex-col gap-2 justify-center items-center font-sans">
        <Suspense fallback={<StatisticsSkeletonGrid />}>
          <RSCStatistics />
        </Suspense>
      </main>
    </>
  );
}
