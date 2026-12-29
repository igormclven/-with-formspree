export const CONTACT_SUBJECTS = [
  "Consulta general",
  "Colaboración",
  "Soporte técnico",
  "Otro",
] as const;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  messageMin: 10,
  messageMax: 2000,
} as const;

export type ContactFieldName =
  "nombre" | "email" | "asunto" | "mensaje" | "consentimiento";

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export type NewsletterFieldName = "email";
export type NewsletterFieldErrors = Partial<
  Record<NewsletterFieldName, string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getFormValue(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

export function validateContactForm(data: FormData): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  const nombre = getFormValue(data, "nombre");
  if (!nombre) {
    errors.nombre = "Escribe tu nombre.";
  } else if (nombre.length < CONTACT_LIMITS.nameMin) {
    errors.nombre = `El nombre debe tener al menos ${CONTACT_LIMITS.nameMin} caracteres.`;
  } else if (nombre.length > CONTACT_LIMITS.nameMax) {
    errors.nombre = `El nombre no puede superar los ${CONTACT_LIMITS.nameMax} caracteres.`;
  }

  const email = getFormValue(data, "email");
  if (!email) {
    errors.email = "Escribe tu correo electrónico.";
  } else if (!isValidEmail(email)) {
    errors.email = "Introduce un correo electrónico válido.";
  }

  const asunto = getFormValue(data, "asunto");
  if (!asunto) {
    errors.asunto = "Selecciona un asunto.";
  } else if (!(CONTACT_SUBJECTS as readonly string[]).includes(asunto)) {
    errors.asunto = "Selecciona un asunto válido.";
  }

  const mensaje = getFormValue(data, "mensaje");
  if (!mensaje) {
    errors.mensaje = "Escribe tu mensaje.";
  } else if (mensaje.length < CONTACT_LIMITS.messageMin) {
    errors.mensaje = `El mensaje debe tener al menos ${CONTACT_LIMITS.messageMin} caracteres.`;
  } else if (mensaje.length > CONTACT_LIMITS.messageMax) {
    errors.mensaje = `El mensaje no puede superar los ${CONTACT_LIMITS.messageMax} caracteres.`;
  }

  if (!data.get("consentimiento")) {
    errors.consentimiento =
      "Debes aceptar el uso de tus datos para enviar el mensaje.";
  }

  return errors;
}

export function validateNewsletterForm(data: FormData): NewsletterFieldErrors {
  const email = getFormValue(data, "email");

  if (!email) {
    return { email: "Escribe tu correo electrónico." };
  }

  if (!isValidEmail(email)) {
    return { email: "Introduce un correo electrónico válido." };
  }

  return {};
}
