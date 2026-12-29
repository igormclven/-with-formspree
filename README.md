# Formularios con Formspree + Next.js

Plantilla base en español para publicar formularios de contacto y newsletter con Next.js y Formspree, sin backend propio. Incluye estados de envío, validación accesible, modo demo, pruebas automáticas y documentación dentro del propio sitio.

## Stack

| Tecnología           | Versión          |
| -------------------- | ---------------- |
| Next.js (App Router) | 16.5.3           |
| React / React DOM    | 19.3.1           |
| `@formspree/react`   | 3.0.0            |
| TypeScript           | 6.0.3            |
| Tailwind CSS         | 4.3.5            |
| Node.js              | 26 LTS           |
| ESLint / Prettier    | 10.17.0 / 3.10.3 |
| Vitest / Playwright  | 5.1.2 / 1.66.1   |

Las versiones están fijadas de forma exacta y el proyecto incluye `package-lock.json`. TypeScript 6.0.3 es la última versión compatible con `eslint-config-next@16.5.3` y `typescript-eslint`, que todavía exigen `<6.1.0`.

## Características

- **Dos formularios completos:** contacto (nombre, email, asunto, mensaje, consentimiento y honeypot) y newsletter (email y honeypot).
- **Estados de extremo a extremo:** envío, éxito con reinicio, errores de validación, errores de Formspree traducidos al español y fallos de red.
- **Accesibilidad:** etiquetas, foco visible, `aria-invalid`, `aria-describedby`, resumen de errores con `role="alert"`, confirmación con `role="status"`, enlace para saltar al contenido y respeto por `prefers-reduced-motion`.
- **Modo demo seguro:** sin IDs de Formspree no se rompe nada; se muestra un aviso con la variable que falta y no se envían datos.
- **Diseño responsive:** Tailwind CSS 4 con tokens propios, sin fuentes externas ni CDN.
- **SEO técnico:** metadatos, canonical, Open Graph, Twitter Card, `sitemap.xml`, `robots.txt` y 404 personalizada.
- **Calidad:** TypeScript estricto, ESLint, Prettier, Vitest + Testing Library, Playwright, axe-core, GitHub Actions y Dependabot.

## Requisitos

- Node.js 26 LTS y npm.
- Una cuenta en [Formspree](https://formspree.io) si quieres activar los formularios reales. Para desarrollo y pruebas no es obligatoria.

## Inicio rápido

```bash
npm install
cp .env.example .env.local
npm run dev
```

La web estará disponible en <http://localhost:3000>. Sin IDs configurados verás el modo demo en las secciones de contacto y newsletter.

## Configurar Formspree

1. Crea un formulario para contacto en Formspree y copia el ID de la URL `https://formspree.io/f/<id>`.
2. Crea otro formulario para la newsletter y copia su ID.
3. Copia `.env.example` a `.env.local` y pega los valores:

```bash
NEXT_PUBLIC_FORMSPREE_CONTACT_ID=tu_formulario
NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID=tu_newsletter
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

| Variable                              | Obligatoria | Uso                                                                                     |
| ------------------------------------- | ----------- | --------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_FORMSPREE_CONTACT_ID`    | No          | ID del formulario de contacto. Si falta, se muestra el modo demo.                       |
| `NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID` | No          | ID del formulario de la newsletter. Si falta, se muestra el modo demo.                  |
| `NEXT_PUBLIC_SITE_URL`                | No          | URL pública para canonical, sitemap y Open Graph. En Vercel se detecta automáticamente. |
| `NEXT_PUBLIC_FORM`                    | No          | Alias heredado del ejemplo original; se usa como alternativa para contacto.             |

Los IDs también pueden pegarse como URL completa (`https://formspree.io/f/<id>`): la plantilla extrae el ID automáticamente. Las variables `NEXT_PUBLIC_` son públicas por diseño y los IDs de Formspree no son secretos; no pongas claves privadas en ellas. Tras cambiar una variable en Vercel hay que volver a desplegar.

## Scripts

| Comando                           | Descripción                                             |
| --------------------------------- | ------------------------------------------------------- |
| `npm run dev`                     | Servidor de desarrollo en `localhost:3000`.             |
| `npm run build`                   | Build de producción.                                    |
| `npm run start`                   | Sirve el build de producción.                           |
| `npm run lint`                    | ESLint 10 con `eslint-config-next` y Prettier.          |
| `npm run typecheck`               | Genera tipos de rutas y ejecuta TypeScript estricto.    |
| `npm run format` / `format:check` | Formatea o comprueba con Prettier.                      |
| `npm test` / `test:watch`         | Pruebas unitarias y de componentes con Vitest.          |
| `npm run test:e2e`                | Pruebas de extremo a extremo con Playwright y axe-core. |
| `npm run check`                   | Formato, lint, tipos, tests y build de producción.      |

La primera vez que ejecutes Playwright en tu máquina necesitarás instalar el navegador:

```bash
npx playwright install chromium
```

Las pruebas de extremo a extremo construyen la web con IDs de prueba e interceptan las peticiones a `formspree.io`, por lo que nunca envían datos reales.

## Estructura del proyecto

```text
app/
  layout.tsx              Layout, metadatos y cabecera/pie
  page.tsx                Portada con los dos formularios
  contacto/page.tsx       Página dedicada de contacto
  guia/page.tsx           Documentación integrada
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
e2e/                      Pruebas de extremo a extremo con Playwright
```

## Cómo funciona

- `ContactSection` y `NewsletterSection` son Server Components: leen la configuración y pasan el ID como prop al formulario cliente. Si no hay ID, renderizan `UnconfiguredForm`.
- Los formularios cliente usan `useForm` de `@formspree/react` 3, validan antes de enviar con `FormData` y llaman a `reset()` para permitir un nuevo envío.
- `lib/form-errors.ts` traduce los códigos de error de Formspree y detecta fallos de red para mostrar mensajes claros en español.
- Los campos incluyen un honeypot `_gotcha` y el asunto del aviso se envía con `data: { _subject: ... }`.
- `NEXT_PUBLIC_SITE_URL` se usa para canonical, sitemap, robots y Open Graph; en Vercel se resuelve con las variables del sistema.

## Pruebas y CI

- **Vitest + Testing Library:** configuración y modo demo, validación, errores traducidos, estados de envío, éxito, reinicio y foco.
- **Playwright:** envío de contacto y newsletter con red interceptada, errores de validación, errores de Formspree, fallo de red, navegación, 404, sitemap, robots y enlace de salto.
- **axe-core:** etiquetas WCAG 2.1 A/AA en portada, contacto, guía y 404, en escritorio y móvil, sin violaciones.
- **GitHub Actions:** `.github/workflows/ci.yml` ejecuta formato, lint, tipos, tests, build y Playwright en Node 26.
- **Dependabot:** actualizaciones semanales de npm y GitHub Actions.

## Despliegue en Vercel

1. Importa el repositorio en Vercel; Next.js se detecta automáticamente y no hace falta `vercel.json`.
2. Añade `NEXT_PUBLIC_FORMSPREE_CONTACT_ID`, `NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID` y, si quieres fijar la URL canónica, `NEXT_PUBLIC_SITE_URL` en **Settings → Environment Variables** para Production y Preview.
3. Despliega y envía un mensaje de prueba real desde el dominio publicado.

## Personalización

- Identidad, descripción y navegación: `lib/site.ts`.
- Colores, tipografías y tokens: `app/globals.css`.
- Campos y validaciones: `components/contact-form.tsx`, `components/newsletter-form.tsx` y `lib/validation.ts`.
- Textos y secciones: `app/page.tsx`, `app/contacto/page.tsx` y `app/guia/page.tsx`.

## Origen

Basado en el ejemplo original [`with-formspree`](https://github.com/vercel/next.js/tree/canary/examples/with-formspree) de Vercel y la integración oficial de Formspree para Next.js. Repositorio privado sin archivo `LICENSE`.
