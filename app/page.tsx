import Link from "next/link";

import { CodeBlock } from "@/components/code-block";
import { ContactSection } from "@/components/contact-section";
import {
  ArrowRightIcon,
  BoltIcon,
  CheckIcon,
  CodeBracketIcon,
  InboxIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { NewsletterSection } from "@/components/newsletter-section";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

const features = [
  {
    icon: InboxIcon,
    title: "Dos formularios, un patrón",
    description:
      "Contacto completo y newsletter con estados de envío, error, éxito y reinicio. La misma estructura para ambos.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Accesible de serie",
    description:
      "Etiquetas, foco visible, resumen de errores, mensajes anunciados y honeypot antispam incluidos desde el principio.",
  },
  {
    icon: BoltIcon,
    title: "Modo demo seguro",
    description:
      "Sin IDs de Formspree la web no se rompe: muestra instrucciones claras, desactiva el envío y no manda datos.",
  },
  {
    icon: CodeBracketIcon,
    title: "Listo para Vercel",
    description:
      "Build estático, variables de entorno documentadas, pruebas automáticas y una guía paso a paso dentro del sitio.",
  },
] as const;

const steps = [
  {
    title: "Crea tus formularios",
    description:
      "Abre dos formularios en Formspree, uno para contacto y otro para la newsletter, y copia el ID de cada uno.",
  },
  {
    title: "Configura las variables",
    description:
      "Copia .env.example a .env.local y pega los IDs. En Vercel, añádelos en Settings → Environment Variables.",
  },
  {
    title: "Despliega y prueba",
    description:
      "Ejecuta las pruebas, despliega en Vercel y envía un mensaje real para comprobar la integración completa.",
  },
] as const;

const quickPoints = [
  "Dos formularios listos",
  "Modo demo incluido",
  "Tests incluidos",
] as const;

const environmentExample = `# 1. Copia las variables de entorno
cp .env.example .env.local

# 2. Pega tus IDs de Formspree
NEXT_PUBLIC_FORMSPREE_CONTACT_ID=tu_formulario
NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID=tu_newsletter

# 3. Arranca el proyecto
npm run dev`;

export default function HomePage() {
  return (
    <>
      <section className="hero-backdrop relative overflow-hidden">
        <div
          className="grid-pattern pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted shadow-xs">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              Next.js 16 · React 19 · Formspree 3
            </p>

            <h1 className="mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.6rem]">
              Formularios que funcionan{" "}
              <span className="text-accent">sin montar un backend</span>.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Una plantilla base en español para publicar formularios de
              contacto y newsletter con Next.js, Formspree y buenas prácticas de
              accesibilidad incluidas.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent"
              >
                Probar el formulario
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/guia"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-muted/60 hover:bg-surface-muted"
              >
                Leer la guía
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {quickPoints.map((point) => (
                <li key={point} className="flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-success" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <CodeBlock title=".env.local">{environmentExample}</CodeBlock>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border bg-surface px-4 py-3 text-xs text-muted shadow-xs">
              <span className="inline-flex items-center gap-2 font-medium text-foreground">
                <span
                  className="h-2 w-2 rounded-full bg-success"
                  aria-hidden="true"
                />
                POST /f/tu_formulario
              </span>
              <span aria-hidden="true">→</span>
              <span>200 OK · mensaje recibido</span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="caracteristicas"
        className="border-t border-border bg-surface/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Qué incluye
            </p>
            <h2
              id="caracteristicas"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Todo lo necesario para empezar con buen pie
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              La plantilla resuelve la integración con Formspree, los estados
              del formulario y la accesibilidad para que puedas centrarte en el
              contenido y el diseño.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-border bg-surface p-5 shadow-xs"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      <NewsletterSection />

      <section aria-labelledby="inicio-rapido" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Guía de inicio
              </p>
              <h2
                id="inicio-rapido"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                De cero a un formulario funcionando en cinco minutos
              </h2>
            </div>
            <Link
              href="/guia"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-hover hover:no-underline sm:self-auto"
            >
              Ver la guía completa
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-surface p-6 shadow-xs"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-mono text-sm font-semibold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
