"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface PrivacyModalProps {
  children: React.ReactNode;
}

export function PrivacyModal({ children }: PrivacyModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-sans tracking-tight leading-relaxed">
            Políticas de Privacidad y Términos de Condiciones
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-mono text-xs">
            Última actualización: {new Date().toLocaleDateString("es-ES")}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-8 text-foreground font-serif tracking-tight">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-primary">
              1. Políticas de Privacidad
            </h2>

            <div className="space-y-4 text-sm leading-relaxed">
              <div>
                <h3 className="font-medium mb-2">
                  Recopilación de Información
                </h3>
                <p className="text-muted-foreground">
                  Recopilamos información que nos proporcionas directamente,
                  como cuando te registras en nuestro servicio, utilizas
                  nuestras funciones o te comunicas con nosotros. Esta
                  información puede incluir tu nombre, dirección de correo
                  electrónico y datos de uso.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Uso de la Información</h3>
                <p className="text-muted-foreground">
                  Utilizamos la información recopilada para proporcionar,
                  mantener y mejorar nuestros servicios, procesar transacciones,
                  enviarte comunicaciones y cumplir con obligaciones legales.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Compartir Información</h3>
                <p className="text-muted-foreground">
                  No vendemos, alquilamos ni compartimos tu información personal
                  con terceros para fines comerciales, excepto como se describe
                  en esta política o con tu consentimiento explícito.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Seguridad de Datos</h3>
                <p className="text-muted-foreground">
                  Implementamos medidas de seguridad técnicas y organizativas
                  apropiadas para proteger tu información personal contra acceso
                  no autorizado, alteración, divulgación o destrucción.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-primary">
              2. Términos y Condiciones
            </h2>

            <div className="space-y-4 text-sm leading-relaxed">
              <div>
                <h3 className="font-medium mb-2">Aceptación de Términos</h3>
                <p className="text-muted-foreground">
                  Al acceder y utilizar este servicio, aceptas estar sujeto a
                  estos términos y condiciones. Si no estás de acuerdo con
                  alguna parte de estos términos, no debes utilizar nuestro
                  servicio.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Uso Permitido</h3>
                <p className="text-muted-foreground">
                  Puedes utilizar nuestro servicio solo para fines legales y de
                  acuerdo con estos términos. No puedes utilizar el servicio de
                  manera que pueda dañar, deshabilitar o comprometer el
                  servicio.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Propiedad Intelectual</h3>
                <p className="text-muted-foreground">
                  El servicio y su contenido original, características y
                  funcionalidad son y seguirán siendo propiedad exclusiva de la
                  empresa y sus licenciantes.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">
                  Limitación de Responsabilidad
                </h3>
                <p className="text-muted-foreground">
                  En ningún caso seremos responsables de daños indirectos,
                  incidentales, especiales, consecuentes o punitivos, incluyendo
                  sin limitación, pérdida de beneficios, datos, uso, buena
                  voluntad u otras pérdidas intangibles.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Modificaciones</h3>
                <p className="text-muted-foreground">
                  Nos reservamos el derecho de modificar o reemplazar estos
                  términos en cualquier momento. Si una revisión es material,
                  proporcionaremos un aviso de al menos 30 días antes de que los
                  nuevos términos entren en vigor.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-primary">
              3. Derechos del Usuario
            </h2>

            <div className="space-y-4 text-sm leading-relaxed">
              <div>
                <h3 className="font-medium mb-2">Acceso y Rectificación</h3>
                <p className="text-muted-foreground">
                  Tienes derecho a acceder, actualizar o eliminar la información
                  personal que tenemos sobre ti. Puedes hacerlo contactándonos
                  directamente.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Portabilidad de Datos</h3>
                <p className="text-muted-foreground">
                  Tienes derecho a solicitar una copia de tus datos personales
                  en un formato estructurado, de uso común y legible por
                  máquina.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">Derecho al Olvido</h3>
                <p className="text-muted-foreground">
                  En ciertas circunstancias, tienes derecho a solicitar que
                  eliminemos tu información personal de nuestros sistemas.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-primary">
              4. Contacto
            </h2>

            <div className="text-sm leading-relaxed">
              <p className="text-muted-foreground">
                Si tienes preguntas sobre esta Política de Privacidad o nuestros
                Términos de Condiciones, contáctanos en:
              </p>
              <ul className="mt-2 space-y-1 text-muted-foreground">
                <li>• Email: privacy@empresa.com</li>
                <li>• Dirección: Calle Principal 123, Ciudad, País</li>
                <li>• Teléfono: +1 (555) 123-4567</li>
              </ul>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
