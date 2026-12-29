import { NewsletterForm } from "@/components/newsletter-form";
import { UnconfiguredForm } from "@/components/unconfigured-form";
import { FORMSPREE_ENV_VARS, getFormspreeConfig } from "@/lib/formspree";

export function NewsletterSection() {
  const { newsletterFormId } = getFormspreeConfig();

  return (
    <section
      id="newsletter"
      className="scroll-mt-20 overflow-hidden bg-ink py-20 text-white sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#f3b59a] uppercase">
            Newsletter
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Una newsletter sencilla de verdad
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Un único campo, validación accesible y confirmación inmediata. Usa
            un formulario de Formspree distinto para cada lista y mantén tus
            suscripciones separadas de los mensajes de contacto.
          </p>
        </div>

        <div className="min-w-0">
          {newsletterFormId ? (
            <NewsletterForm formId={newsletterFormId} />
          ) : (
            <UnconfiguredForm
              variant="dark"
              envVar={FORMSPREE_ENV_VARS.newsletter}
              formName="Formulario de newsletter"
              exampleValue="tu_newsletter"
            />
          )}
        </div>
      </div>
    </section>
  );
}
