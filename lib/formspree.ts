export const FORMSPREE_ENV_VARS = {
  contact: "NEXT_PUBLIC_FORMSPREE_CONTACT_ID",
  newsletter: "NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID",
} as const;

export type FormspreeConfig = {
  contactFormId: string | null;
  newsletterFormId: string | null;
};

const FORM_ID_PATTERN = /^[A-Za-z0-9]+$/;
const FORM_URL_PATTERN = /^https?:\/\/formspree\.io\/f\/([A-Za-z0-9]+)\/?$/i;

/**
 * Acepta el ID del formulario o la URL completa que muestra Formspree
 * (https://formspree.io/f/<id>) y devuelve solo el ID.
 */
export function parseFormId(rawValue: string | undefined): string | null {
  const value = rawValue?.trim();

  if (!value) {
    return null;
  }

  const fromUrl = value.match(FORM_URL_PATTERN);
  const candidate = fromUrl?.[1] ?? value;

  return FORM_ID_PATTERN.test(candidate) ? candidate : null;
}

export function getFormspreeConfig(
  env: Record<string, string | undefined> = process.env,
): FormspreeConfig {
  return {
    contactFormId:
      parseFormId(env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID) ??
      parseFormId(env.NEXT_PUBLIC_FORM),
    newsletterFormId: parseFormId(env.NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID),
  };
}
