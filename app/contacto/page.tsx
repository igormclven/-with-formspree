import { ContactSection } from "@/components/contact-section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contacto",
  description:
    "Envía un mensaje de prueba con el formulario de contacto accesible de esta plantilla, conectado a Formspree.",
  path: "/contacto",
});

export default function ContactPage() {
  return (
    <>
      <section className="hero-backdrop border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Contacto
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            Hablemos de tu próximo formulario
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Este es el mismo componente de contacto que se usa en la portada,
            listo para que lo adaptes a tu proyecto y lo conectes con tu propio
            formulario de Formspree.
          </p>
        </div>
      </section>

      <ContactSection
        eyebrow="Formulario de contacto"
        title="Envíanos un mensaje"
        description="Rellena los campos y observa cómo se comportan la validación, los estados de envío y la confirmación. Puedes cambiar los textos y los campos en tus propios componentes."
      />
    </>
  );
}
