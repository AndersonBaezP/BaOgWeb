import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";

export default function LegalPage() {
  return (
    <Section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold text-primary md:text-4xl">Aviso Legal</h1>

        <div className="space-y-5 text-foreground/85">
          <p>
            Este sitio web, su diseño, identidad visual, textos, imágenes, estructura, código fuente
            y demás contenidos son propiedad de <strong>BaOgsystems</strong>, salvo que se indique
            lo contrario.
          </p>

          <p>
            Queda prohibida la copia, reproducción, distribución, modificación, publicación,
            transmisión o uso total o parcial del contenido de este sitio sin autorización previa y
            por escrito de BaOgsystems.
          </p>

          <p>
            El uso no autorizado del contenido podrá dar lugar a las acciones legales
            correspondientes en materia de propiedad intelectual y derechos de autor.
          </p>
        </div>
      </Container>
    </Section>
  );
}
