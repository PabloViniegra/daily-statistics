import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  Zap,
  Shield,
  BarChart3,
  Clock,
  Users,
  ArrowRight
} from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Dashboards Interactivos",
    description: "Gráficos interactivos y animados con tecnología React que transforman datos complejos en visualizaciones comprensibles para análisis empresarial.",
    badge: "Visual",
    color: "text-blue-500"
  },
  {
    icon: Zap,
    title: "Rendimiento Optimizado",
    description: "Plataforma ultra-rápida con Next.js 15, lazy loading y caching inteligente para una experiencia de usuario excepcional en analytics.",
    badge: "Rápido",
    color: "text-yellow-500"
  },
  {
    icon: Shield,
    title: "Seguridad de Datos",
    description: "Protección avanzada de información empresarial con las mejores prácticas de seguridad web y encriptación de datos.",
    badge: "Seguro",
    color: "text-green-500"
  },
  {
    icon: BarChart3,
    title: "Múltiples Tipos de Gráficos",
    description: "Amplia variedad de visualizaciones: gráficos de barras, líneas, pasteles, radiales y mapas de calor para diferentes análisis de datos.",
    badge: "Versátil",
    color: "text-purple-500"
  },
  {
    icon: Clock,
    title: "Datos en Tiempo Real",
    description: "Actualizaciones automáticas de estadísticas y métricas empresariales para monitoreo continuo y toma de decisiones inmediata.",
    badge: "Live",
    color: "text-red-500"
  },
  {
    icon: Users,
    title: "UX/UI Responsive",
    description: "Diseño adaptativo y accesible optimizado para dispositivos móviles, tablets y desktop con interfaz moderna y intuitiva.",
    badge: "UX",
    color: "text-indigo-500"
  }
];

export function AboutFeatures() {
  return (
    <section className="space-y-8" aria-labelledby="features-title">
      <div className="text-center space-y-4">
        <h2 id="features-title" className="text-3xl md:text-4xl font-bold font-sans tracking-tight">
          Funcionalidades Avanzadas de Visualización de Datos
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
          Descubre las características que hacen de nuestra plataforma de analytics
          la mejor opción para visualizar estadísticas empresariales y crear dashboards interactivos.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
        {features.map((feature, index) => (
          <Card
            key={index}
            role="listitem"
            className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-muted/50 hover:border-primary/20"
          >
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg bg-muted/50 ${feature.color} group-hover:scale-110 transition-transform duration-200`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  {feature.badge}
                </Badge>
              </div>
              <CardTitle className="text-xl font-sans group-hover:text-primary transition-colors">
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4 font-serif">
                {feature.description}
              </p>
              <div className="flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono">
                <span>Explorar</span>
                <ArrowRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}