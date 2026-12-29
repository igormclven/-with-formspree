import type { ReactNode } from "react";

import { CodeBlock } from "@/components/code-block";
import { ArrowUpRightIcon, CheckIcon } from "@/components/icons";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Guía de inicio",
  description:
    "Aprende a instalar, configurar Formspree, personalizar y desplegar esta plantilla de formularios con Next.js.",
  path: "/guia",
});

const toc = [
  { href: "#inicio-rapido", label: "Inicio rápido" },
  { href: "#formspree", label: "Crear los formularios" },
  { href: "#variables-entorno", label: "Variables de entorno" },
  { href: "#estructura", label: "Estructura del proyecto" },
  { href: "#componentes", label: "Cómo funcionan los componentes" },
  { href: "#modo-demo", label: "Modo demo" },
  { href: "#pruebas", label: "Pruebas y calidad" },
  { href: "#despliegue", label: "Despliegue en Vercel" },
  { href: "#accesibilidad", label: "Accesibilidad" },
  { href: "#personalizacion", label: "Personalización" },
] as const;

const quickStartCode = `npm install
cp .env.example .env.local
npm run dev

# Comprobación completa antes de publicar
npm run check`;

const envExampleCode = `NEXT_PUBLIC_FORMSPREE_CONTACT_ID=tu_formulario
NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID=tu_newsletter
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com`;

const structureCode = `app/
  layout.tsx              Layout, metadatos y cabecera/pie
  page.tsx                Portada con los dos formularios
  contacto/page.tsx       Página dedicada de contacto
  guia/page.tsx           Esta guía
  not-found.tsx           404 personalizada
  sitemap.ts / robots.ts  SEO técnico
  globals.css             Tailwind 4 y tokens de diseño
components/
  contact-form.tsx        Formulario de contacto (cliente)
  newsletter-form.tsx     Formulario de newsletter (cliente)
  contact-section.tsx     Sección servidor que elige formulario o demo
  newsletter-section.tsx  Sección servidor de la newsletter
  unconfigured-form.tsx   Aviso de modo demo
  site-header.tsx / site-footer.tsx
lib/
  formspree.ts            Lectura y validación de IDs
  validation.ts           Validación de campos
  form-errors.ts          Traducción de errores de Formspree
  metadata.ts / site.ts   Metadatos y configuración del sitio
tests/                    Pruebas unitarias y de componentes
e2e/                      Pruebas de extremo a extremo con Playwright`;

const useFormCode = `"use client";

const [state, submit, reset] = useForm<ContactFormValues>(formId, {
  data: { _subject: "Nuevo mensaje desde la web" },
});

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const data = new FormData(event.currentTarget);
  const errors = validateContactForm(data);

  if (Object.keys(errors).length > 0) {
    setClientErrors(errors);
    return;
  }

  void submit(data);
}`;

const testCommands = `npm run lint        # ESLint 10
npm run typecheck   # next typegen + TypeScript estricto
npm run test        # Vitest + Testing Library
npm run test:e2e    # Playwright + axe-core
npm run check       # Todo lo anterior + build de producción`;

type GuideSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function GuideSection({ id, title, children }: GuideSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-t border-border pt-10 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-title`}
        className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[0.95rem] leading-7 text-muted">
        {children}
      </div>
    </section>
  );
}

function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4 hover:text-accent-hover hover:no-underline"
    >
      {children}
      <ArrowUpRightIcon className="h-3.5 w-3.5" />
      <span className="sr-only">(se abre en una nueva pestaña)</span>
    </a>
  );
}

export default function GuidePage() {
  return (
    <>
      <section className="hero-backdrop border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Documentación
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            Guía para personalizar y publicar la plantilla
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Desde conectar tus formularios de Formspree hasta ejecutar las
            pruebas y desplegar en Vercel. Todo lo que necesitas para reutilizar
            esta base en tu propio proyecto.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14 lg:px-8">
        <aside className="hidden lg:block" aria-label="Índice de la guía">
          <div className="sticky top-24">
            <p className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
              En esta guía
            </p>
            <nav aria-label="Secciones de la guía" className="mt-3">
              <ul className="space-y-1.5 border-l border-border">
                {toc.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="-ml-px block border-l border-transparent py-1 pl-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        <div className="min-w-0">
          <nav
            aria-label="Secciones de la guía"
            className="mb-8 rounded-2xl border border-border bg-surface p-4 lg:hidden"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
              En esta guía
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {toc.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted underline decoration-border underline-offset-4 hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="space-y-10">
            <GuideSection id="inicio-rapido" title="Inicio rápido">
              <p>
                Necesitas{" "}
                <strong className="text-foreground">Node.js 26 LTS</strong> y
                npm. Clona el repositorio, instala las dependencias y arranca el
                servidor de desarrollo:
              </p>
              <CodeBlock title="Terminal">{quickStartCode}</CodeBlock>
              <p>
                La web estará disponible en{" "}
                <InlineCode>http://localhost:3000</InlineCode>. Si todavía no
                has configurado ningún ID de Formspree, verás el modo demo en
                lugar de los formularios activos.
              </p>
            </GuideSection>

            <GuideSection id="formspree" title="Crear los formularios">
              <p>
                Formspree recibe los envíos y te avisa por correo. Esta
                plantilla usa dos formularios independientes para mantener
                separadas las suscripciones de los mensajes de contacto:
              </p>
              <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-accent">
                <li>
                  Crea una cuenta en{" "}
                  <ExternalLink href="https://formspree.io">
                    Formspree
                  </ExternalLink>{" "}
                  y un formulario nuevo para contacto.
                </li>
                <li>
                  Copia el ID de la URL del endpoint:{" "}
                  <InlineCode>https://formspree.io/f/&lt;id&gt;</InlineCode>.
                  También puedes pegar la URL completa en la variable de
                  entorno; la plantilla extrae el ID automáticamente.
                </li>
                <li>
                  Crea un segundo formulario para la newsletter y copia su ID.
                </li>
                <li>
                  Configura las notificaciones y el correo de destino en el
                  panel de cada formulario.
                </li>
              </ol>
              <p>
                No hace falta crear los campos en Formspree: se envían con los
                nombres del formulario (<InlineCode>nombre</InlineCode>,{" "}
                <InlineCode>email</InlineCode>, <InlineCode>asunto</InlineCode>,{" "}
                <InlineCode>mensaje</InlineCode>,{" "}
                <InlineCode>consentimiento</InlineCode> y{" "}
                <InlineCode>email</InlineCode> para la newsletter). El campo
                oculto <InlineCode>_gotcha</InlineCode> actúa como honeypot
                antispam y <InlineCode>_subject</InlineCode> define el asunto
                del aviso.
              </p>
            </GuideSection>

            <GuideSection id="variables-entorno" title="Variables de entorno">
              <p>
                Copia <InlineCode>.env.example</InlineCode> a{" "}
                <InlineCode>.env.local</InlineCode> y rellena los valores que
                necesites:
              </p>
              <CodeBlock title=".env.local">{envExampleCode}</CodeBlock>
              <div
                role="region"
                aria-label="Tabla de variables de entorno"
                tabIndex={0}
                className="overflow-x-auto rounded-xl border border-border bg-surface"
              >
                <table className="w-full min-w-[42rem] text-left text-sm">
                  <caption className="sr-only">
                    Variables de entorno de la plantilla
                  </caption>
                  <thead className="border-b border-border bg-surface-muted/60 text-xs tracking-[0.12em] text-muted uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Variable
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Obligatoria
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Uso
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs text-foreground">
                        NEXT_PUBLIC_FORMSPREE_CONTACT_ID
                      </td>
                      <td className="px-4 py-3 text-muted">No</td>
                      <td className="px-4 py-3 text-muted">
                        ID del formulario de contacto. Si falta, se muestra el
                        modo demo.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs text-foreground">
                        NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID
                      </td>
                      <td className="px-4 py-3 text-muted">No</td>
                      <td className="px-4 py-3 text-muted">
                        ID del formulario de la newsletter. Si falta, se muestra
                        el modo demo.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs text-foreground">
                        NEXT_PUBLIC_SITE_URL
                      </td>
                      <td className="px-4 py-3 text-muted">No</td>
                      <td className="px-4 py-3 text-muted">
                        URL pública para canonical, sitemap y Open Graph. En
                        Vercel se detecta automáticamente.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs text-foreground">
                        NEXT_PUBLIC_FORM
                      </td>
                      <td className="px-4 py-3 text-muted">No</td>
                      <td className="px-4 py-3 text-muted">
                        Alias heredado del ejemplo original; se usa como
                        alternativa para el formulario de contacto.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Las variables con prefijo <InlineCode>NEXT_PUBLIC_</InlineCode>{" "}
                son públicas por diseño: los IDs de Formspree se incluyen en el
                HTML y no son secretos. No pongas claves privadas en ellas. Los
                archivos <InlineCode>.env*</InlineCode> están ignorados por Git
                salvo <InlineCode>.env.example</InlineCode>.
              </p>
              <p>
                Tras cambiar una variable en Vercel es necesario volver a
                desplegar para que el nuevo valor forme parte del build.
              </p>
            </GuideSection>

            <GuideSection id="estructura" title="Estructura del proyecto">
              <p>
                El proyecto separa el contenido y el diseño de la lógica de
                formularios. Los componentes de formulario son los únicos que se
                ejecutan en el cliente:
              </p>
              <CodeBlock title="Estructura">{structureCode}</CodeBlock>
            </GuideSection>

            <GuideSection
              id="componentes"
              title="Cómo funcionan los componentes"
            >
              <p>
                Las secciones <InlineCode>ContactSection</InlineCode> y{" "}
                <InlineCode>NewsletterSection</InlineCode> son componentes de
                servidor. Leen la configuración y pasan el ID como prop al
                formulario cliente, o muestran{" "}
                <InlineCode>UnconfiguredForm</InlineCode> si no hay ID.
              </p>
              <p>
                Dentro del formulario se usa el hook oficial{" "}
                <InlineCode>useForm</InlineCode> de{" "}
                <InlineCode>@formspree/react</InlineCode>. La validación en
                cliente se ejecuta antes de enviar y el resultado se pasa como{" "}
                <InlineCode>FormData</InlineCode>:
              </p>
              <CodeBlock title="components/contact-form.tsx">
                {useFormCode}
              </CodeBlock>
              <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                <li>
                  <InlineCode>lib/validation.ts</InlineCode> contiene las reglas
                  de nombre, email, asunto, mensaje y consentimiento.
                </li>
                <li>
                  <InlineCode>lib/form-errors.ts</InlineCode> traduce los
                  códigos de error de Formspree a mensajes claros en español,
                  incluidos los fallos de red.
                </li>
                <li>
                  El hook devuelve <InlineCode>reset</InlineCode> en la versión
                  3, que se usa para el botón «Enviar otro mensaje».
                </li>
              </ul>
            </GuideSection>

            <GuideSection id="modo-demo" title="Modo demo">
              <p>
                Si un formulario no tiene ID, la web no falla ni simula envíos
                correctos: muestra una tarjeta con la variable que falta y un
                ejemplo de <InlineCode>.env.local</InlineCode>. Así puedes
                desplegar la plantilla, revisar el diseño y documentar la
                configuración antes de conectar Formspree.
              </p>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="flex gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    Para probar los formularios en local sin crear un formulario
                    real, ejecuta las pruebas de Playwright: construyen la web
                    con IDs de prueba e interceptan las peticiones a{" "}
                    <InlineCode>formspree.io</InlineCode>.
                  </span>
                </p>
              </div>
            </GuideSection>

            <GuideSection id="pruebas" title="Pruebas y calidad">
              <p>
                El proyecto incluye comprobación de tipos, linting, pruebas
                unitarias con Vitest y Testing Library, y pruebas de extremo a
                extremo con Playwright y axe-core:
              </p>
              <CodeBlock title="Scripts">{testCommands}</CodeBlock>
              <p>
                La primera vez que ejecutes Playwright en tu máquina necesitas
                instalar el navegador:
              </p>
              <CodeBlock title="Terminal">
                npx playwright install chromium
              </CodeBlock>
              <p>
                Las pruebas de extremo a extremo comprueban la validación, el
                envío correcto, los errores de Formspree, el reinicio del
                formulario, la navegación, la 404 y la accesibilidad en
                escritorio y móvil. No se envía ningún dato real.
              </p>
            </GuideSection>

            <GuideSection id="despliegue" title="Despliegue en Vercel">
              <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-accent">
                <li>Importa el repositorio en Vercel y elige el proyecto.</li>
                <li>
                  Mantén el framework detectado como Next.js, con{" "}
                  <InlineCode>npm run build</InlineCode> como comando de build.
                </li>
                <li>
                  Añade las variables de entorno en{" "}
                  <strong className="text-foreground">
                    Settings → Environment Variables
                  </strong>{" "}
                  para Production y Preview.
                </li>
                <li>
                  Despliega y envía un mensaje de prueba desde el dominio
                  publicado para confirmar que llega a Formspree.
                </li>
              </ol>
              <p>
                La plantilla no necesita <InlineCode>vercel.json</InlineCode>:
                Next.js se detecta automáticamente. En previews, la URL canónica
                usa el dominio del despliegue; en producción usa el dominio de
                producción de Vercel o el valor de{" "}
                <InlineCode>NEXT_PUBLIC_SITE_URL</InlineCode> si lo defines.
              </p>
            </GuideSection>

            <GuideSection id="accesibilidad" title="Accesibilidad">
              <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                <li>
                  Cada campo tiene una etiqueta asociada y los obligatorios usan
                  el atributo <InlineCode>required</InlineCode>.
                </li>
                <li>
                  Los errores se enlazan con{" "}
                  <InlineCode>aria-describedby</InlineCode> y los campos
                  inválidos marcan <InlineCode>aria-invalid</InlineCode>.
                </li>
                <li>
                  El resumen de errores usa{" "}
                  <InlineCode>role=&quot;alert&quot;</InlineCode> y recibe el
                  foco cuando falla el envío; en errores de cliente el foco va
                  al primer campo inválido.
                </li>
                <li>
                  La confirmación usa{" "}
                  <InlineCode>role=&quot;status&quot;</InlineCode> y mueve el
                  foco al título; al pulsar «Enviar otro mensaje» el foco vuelve
                  al primer campo.
                </li>
                <li>
                  Hay enlace para saltar al contenido, foco visible, contraste
                  cuidado y respeto por{" "}
                  <InlineCode>prefers-reduced-motion</InlineCode>.
                </li>
                <li>
                  Las pruebas de Playwright ejecutan axe-core sobre las páginas
                  principales en escritorio y móvil.
                </li>
              </ul>
            </GuideSection>

            <GuideSection id="personalizacion" title="Personalización">
              <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                <li>
                  Cambia el nombre, la descripción y la navegación en{" "}
                  <InlineCode>lib/site.ts</InlineCode>.
                </li>
                <li>
                  Ajusta colores y tipografías en los tokens de{" "}
                  <InlineCode>app/globals.css</InlineCode>.
                </li>
                <li>
                  Modifica los campos en{" "}
                  <InlineCode>components/contact-form.tsx</InlineCode> y sus
                  reglas en <InlineCode>lib/validation.ts</InlineCode>.
                </li>
                <li>
                  Actualiza los textos de la portada y de esta guía en{" "}
                  <InlineCode>app/page.tsx</InlineCode> y{" "}
                  <InlineCode>app/guia/page.tsx</InlineCode>.
                </li>
                <li>
                  Si cambias el comportamiento de los formularios, actualiza las
                  pruebas de <InlineCode>tests/</InlineCode> y{" "}
                  <InlineCode>e2e/</InlineCode>.
                </li>
              </ul>
            </GuideSection>
          </article>
        </div>
      </div>
    </>
  );
}
