export type FormspreeErrorEntry = {
  readonly code: string;
  readonly message: string;
};

export type FormspreeErrorLike<T extends string> = {
  getFormErrors(): readonly FormspreeErrorEntry[];
  getFieldErrors(field: T): readonly FormspreeErrorEntry[];
};

const FIELD_ERROR_MESSAGES: Record<string, string> = {
  REQUIRED_FIELD_EMPTY: "Este campo es obligatorio.",
  REQUIRED_FIELD_MISSING: "Este campo es obligatorio.",
  TYPE_EMAIL: "Introduce un correo electrónico válido.",
  TYPE_NUMERIC: "Introduce un número válido.",
  TYPE_TEXT: "Introduce un texto válido.",
};

const FORM_ERROR_MESSAGES: Record<string, string> = {
  BLOCKED: "No se pudo enviar el formulario. Inténtalo de nuevo más tarde.",
  EMPTY: "El formulario está vacío. Rellena los campos antes de enviarlo.",
  FILES_TOO_BIG: "El archivo adjunto es demasiado grande.",
  FORM_NOT_FOUND:
    "El formulario no está configurado correctamente. Revisa el ID de Formspree.",
  INACTIVE: "Este formulario no está activo en Formspree.",
  NO_FILE_UPLOADS: "Este formulario no admite subidas de archivos.",
  PROJECT_NOT_FOUND:
    "El proyecto de Formspree no existe. Revisa la configuración.",
  TOO_MANY_FILES: "Se han adjuntado demasiados archivos.",
};

const GENERIC_FIELD_ERROR = "Revisa este campo.";
const GENERIC_FORM_ERROR =
  "No se pudo enviar el formulario. Inténtalo de nuevo en unos minutos.";
const NETWORK_FORM_ERROR =
  "No se pudo conectar con Formspree. Comprueba tu conexión e inténtalo de nuevo.";

const NETWORK_ERROR_PATTERN =
  /failed to fetch|load failed|networkerror|network request failed|fetch/i;

export function getFieldErrorMessage<T extends string>(
  errors: FormspreeErrorLike<T> | null | undefined,
  field: T,
): string | null {
  if (!errors) {
    return null;
  }

  const [entry] = errors.getFieldErrors(field);

  if (!entry) {
    return null;
  }

  return (
    FIELD_ERROR_MESSAGES[entry.code] ??
    (entry.code === "UNSPECIFIED" && entry.message
      ? entry.message
      : GENERIC_FIELD_ERROR)
  );
}

export function getFormErrorMessage<T extends string>(
  errors: FormspreeErrorLike<T> | null | undefined,
): string | null {
  if (!errors) {
    return null;
  }

  const entries = errors.getFormErrors();

  if (entries.length === 0) {
    return null;
  }

  const messages = entries.map((entry) => {
    if (
      entry.code === "UNSPECIFIED" &&
      NETWORK_ERROR_PATTERN.test(entry.message)
    ) {
      return NETWORK_FORM_ERROR;
    }

    return FORM_ERROR_MESSAGES[entry.code] ?? GENERIC_FORM_ERROR;
  });

  return Array.from(new Set(messages)).join(" ");
}
