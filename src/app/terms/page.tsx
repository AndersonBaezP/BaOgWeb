import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";

export default function TermsPage() {
  return (
    <Section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold text-primary md:text-4xl">Términos de Servicio</h1>

        <div className="space-y-5 text-foreground/85">
          <p>
            Al acceder y utilizar este sitio web de <strong>BaOgsystems</strong>, aceptas estos
            términos de servicio y nuestras condiciones legales aplicables.
          </p>

          <p>
            Todo el contenido, diseño, identidad visual, textos, imágenes y código publicado en este
            sitio pertenece a BaOgsystems o cuenta con autorización para su uso.
          </p>

          <p>
            Queda prohibida la copia, reproducción, distribución, publicación o uso total o parcial
            sin autorización previa y por escrito de BaOgsystems.
          </p>

          <p>
            BaOgsystems puede actualizar estos términos en cualquier momento. El uso continuado del
            sitio implica la aceptación de dichos cambios.
          </p>
        </div>
      </Container>
    </Section>
  );
}
