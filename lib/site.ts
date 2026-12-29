export const siteConfig = {
  name: "Formularios con Formspree",
  shortName: "Formspree + Next.js",
  tagline: "Plantilla base para Next.js",
  description:
    "Plantilla base en español para crear formularios de contacto y newsletter con Next.js, React y Formspree, sin backend propio.",
  locale: "es_ES",
  nav: [
    { href: "/", label: "Inicio" },
    { href: "/contacto", label: "Contacto" },
    { href: "/guia", label: "Guía" },
  ],
} as const;

const FALLBACK_SITE_URL = "http://localhost:3000";

function resolveSiteUrl(): string {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (explicitUrl) {
    return explicitUrl;
  }

  const vercelUrl =
    process.env.VERCEL_ENV === "preview"
      ? process.env.VERCEL_URL
      : (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL);

  return vercelUrl ? `https://${vercelUrl}` : FALLBACK_SITE_URL;
}

export function getSiteUrl(): string {
  try {
    return new URL(resolveSiteUrl()).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}
