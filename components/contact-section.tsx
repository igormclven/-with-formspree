import { ContactForm } from "@/components/contact-form";
import { CheckIcon } from "@/components/icons";
import { UnconfiguredForm } from "@/components/unconfigured-form";
import { FORMSPREE_ENV_VARS, getFormspreeConfig } from "@/lib/formspree";

const contactBenefits = [
  "Validación en cliente y errores de Formspree traducidos al español.",
  "Estados de envío, éxito y error con foco y mensajes accesibles.",
  "Campo honeypot para reducir el spam sin añadir captchas.",
  "Sin recargar la página y sin backend propio.",
] as const;

type ContactSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function ContactSection({
  eyebrow = "Contacto",
  title = "Cuéntanos qué necesitas",
  description = "Este formulario es un ejemplo completo y funcional. Envía un mensaje de prueba cuando conectes tu propio formulario de Formspree o reutiliza el componente en tu proyecto.",
}: ContactSectionProps) {
  const { contactFormId } = getFormspreeConfig();

  return (
    <section
      id="contacto"
      className="scroll-mt-20 border-t border-border bg-surface/60 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div className="max-w-lg">
          <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {description}
          </p>

          <ul className="mt-7 space-y-3.5">
            {contactBenefits.map((benefit) => (
              <li
                key={benefit}
                className="flex gap-3 text-sm leading-relaxed text-foreground"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-muted">
            <p>
              <span className="font-semibold text-foreground">
                ¿Cómo se envían los datos?
              </span>{" "}
              El navegador los envía directamente a Formspree usando tu ID
              público de formulario. No hay backend propio ni claves secretas en
              el cliente.
            </p>
          </div>
        </div>

        <div className="min-w-0">
          {contactFormId ? (
            <ContactForm formId={contactFormId} />
          ) : (
            <UnconfiguredForm
              envVar={FORMSPREE_ENV_VARS.contact}
              formName="Formulario de contacto"
              exampleValue="tu_formulario"
            />
          )}
        </div>
      </div>
    </section>
  );
}
