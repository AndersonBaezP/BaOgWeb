import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";

export default function PrivacyPage() {
  return (
    <Section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold text-primary md:text-4xl">Política de Privacidad</h1>

        <div className="space-y-5 text-foreground/85">
          <p>
            En <strong>BaOgsystems</strong> valoramos tu privacidad. Esta política describe cómo
            recopilamos, usamos y protegemos la información que compartes al utilizar este sitio.
          </p>

          <p>
            Podemos recopilar datos de contacto que envíes voluntariamente (por ejemplo, nombre,
            correo y mensaje) con el único fin de responder solicitudes, brindar soporte y mejorar
            nuestros servicios.
          </p>

          <p>
            No vendemos ni compartimos tus datos personales con terceros, salvo obligación legal o
            cuando sea necesario para prestar el servicio solicitado.
          </p>

          <p>
            Aplicamos medidas razonables de seguridad para proteger la información. Sin embargo,
            ningún sistema es completamente infalible, por lo que no se puede garantizar seguridad
            absoluta.
          </p>

          <p>
            Al usar este sitio aceptas esta política. BaOgsystems podrá actualizar este documento en
            cualquier momento; los cambios entrarán en vigor desde su publicación en esta página.
          </p>
        </div>
      </Container>
    </Section>
  );
}
