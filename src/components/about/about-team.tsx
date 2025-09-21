import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const team = [
  {
    name: "Pablo Viniegra Picazo",
    role: "Fullstack Developer",
    description: "Experto en desarrollo web moderno y diseño de interfaces.",
    skills: ["React", "TypeScript", "UI/UX", "Next JS"],
    icon: Code2,
    color: "text-blue-500",
  },
];

export function AboutTeam() {
  return (
    <section className="space-y-8" aria-labelledby="team-title">
      <div className="text-center space-y-4">
        <h2
          id="team-title"
          className="text-3xl md:text-4xl font-bold font-sans tracking-tight"
        >
          Nuestro equipo
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
          Conoce a los desarrolladores apasionados que hacen posible esta
          plataforma.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 content-center">
        {team.map((member, index) => (
          <Card
            key={index}
            className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto">
                <div
                  className={`w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center ${member.color} group-hover:scale-110 transition-transform duration-200`}
                >
                  <member.icon className="h-8 w-8" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold font-sans">
                  {member.name}
                </h3>
                <p className="text-primary font-medium font-mono">
                  {member.role}
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-center leading-relaxed font-serif">
                {member.description}
              </p>

              <div className="flex flex-wrap gap-2 justify-center">
                {member.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="text-xs"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="flex justify-center space-x-3 pt-4">
                <div className="p-2 rounded-full bg-muted/50 hover:bg-muted hover:text-primary transition-colors cursor-pointer">
                  <Github className="h-4 w-4" />
                </div>
                <div className="p-2 rounded-full bg-muted/50 hover:bg-muted hover:text-primary transition-colors cursor-pointer">
                  <Linkedin className="h-4 w-4" />
                </div>
                <div className="p-2 rounded-full bg-muted/50 hover:bg-muted hover:text-primary transition-colors cursor-pointer">
                  <Mail className="h-4 w-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
        <CardContent className="p-8 text-center">
          <h3 className="text-xl font-semibold font-sans tracking-tighter mb-4">
            ¿Quieres unirte al equipo?
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl mx-auto font-serif text-pretty text-md">
            Estamos siempre buscando talento apasionado por la visualización de
            datos y el desarrollo web moderno. Si te interesa formar parte de
            nuestro equipo, no dudes en contactarnos.
          </p>
          <div className="flex justify-center space-x-4">
            <Badge
              variant="outline"
              className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors font-mono tracking-tighter"
            >
              Ver oportunidades
            </Badge>
            <Badge
              variant="outline"
              className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors font-mono tracking-tighter"
            >
              Contactar
            </Badge>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
