import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const technologies = [
  {
    category: "Frontend",
    items: [
      { name: "Next.js 15", description: "Framework React con App Router", version: "15.x" },
      { name: "TypeScript", description: "Tipado estático para JavaScript", version: "5.x" },
      { name: "Tailwind CSS", description: "Framework CSS utility-first", version: "3.x" },
      { name: "shadcn/ui", description: "Componentes UI modernos", version: "Latest" }
    ]
  },
  {
    category: "Visualización",
    items: [
      { name: "Recharts", description: "Librería de gráficos para React", version: "2.x" },
      { name: "Lucide Icons", description: "Iconos SVG optimizados", version: "Latest" },
      { name: "Framer Motion", description: "Animaciones fluidas", version: "11.x" }
    ]
  },
  {
    category: "Desarrollo",
    items: [
      { name: "Turbopack", description: "Bundler ultra-rápido", version: "Rust" },
      { name: "ESLint", description: "Linter para JavaScript/TypeScript", version: "9.x" },
      { name: "pnpm", description: "Gestor de paquetes eficiente", version: "9.x" }
    ]
  }
];

export function AboutTechnologies() {
  return (
    <section className="space-y-8" aria-labelledby="tech-title">
      <div className="text-center space-y-4">
        <h2 id="tech-title" className="text-3xl md:text-4xl font-bold font-sans tracking-tight">
          Stack tecnológico
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
          Utilizamos las tecnologías más modernas y eficientes para ofrecer
          la mejor experiencia posible.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {technologies.map((tech, categoryIndex) => (
          <Card key={categoryIndex} className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl font-semibold font-sans text-center">
                {tech.category}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {tech.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors group/item cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium font-mono group-hover/item:text-primary transition-colors">
                      {item.name}
                    </h4>
                    <Badge variant="outline" className="text-xs">
                      {item.version}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground font-serif">
                    {item.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
        <CardContent className="p-8 text-center">
          <h3 className="text-xl font-semibold font-sans mb-4">¿Por qué estas tecnologías?</h3>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto font-serif">
            Seleccionamos cuidadosamente cada tecnología por su rendimiento, escalabilidad
            y facilidad de mantenimiento. Este stack nos permite crear una aplicación rápida,
            moderna y con una excelente experiencia de desarrollo.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}