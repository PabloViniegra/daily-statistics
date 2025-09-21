import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp } from "lucide-react";

export function AboutHero() {
  return (
    <section
      className="text-center space-y-6 mt-10"
      aria-labelledby="hero-title"
    >
      <div className="space-y-4">
        <Badge
          variant="outline"
          className="mx-auto text-primary border-primary/20 font-mono text-xs"
        >
          <BarChart3 className="h-4 w-4 mr-2" />
          Estadísticas Diarias
        </Badge>
        <h1
          id="hero-title"
          className="text-4xl md:text-5xl font-bold font-sans tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent"
        >
          Plataforma de Visualización de Datos y Estadísticas Diarias
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-serif tracking-tighter text-balance text-md my-2">
          Nuestra plataforma de análisis de datos te permite explorar
          estadísticas diarias con gráficos interactivos y dashboards en tiempo
          real. Transformamos datos complejos en visualizaciones comprensibles
          para la toma de decisiones empresariales.
        </p>
      </div>

      <Card
        className="max-w-4xl mx-auto mt-12"
        role="region"
        aria-labelledby="stats-title"
      >
        <CardContent className="p-8">
          <h2 id="stats-title" className="sr-only">
            Estadísticas de la plataforma
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold font-mono text-primary">
                100+
              </div>
              <p className="text-sm text-muted-foreground font-serif">
                Métricas disponibles
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold font-mono text-primary">
                24/7
              </div>
              <p className="text-sm text-muted-foreground font-serif">
                Actualización continua
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-1">
                <TrendingUp className="h-6 w-6 text-green-500" />
                <div className="text-3xl font-bold font-mono text-primary">
                  99%
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-serif">
                Precisión en datos
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
