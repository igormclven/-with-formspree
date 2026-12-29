import { describe, expect, it } from "vitest";

import {
  getFieldErrorMessage,
  getFormErrorMessage,
  type FormspreeErrorEntry,
} from "@/lib/form-errors";

function createErrors({
  formErrors = [],
  fieldErrors = {},
}: {
  formErrors?: FormspreeErrorEntry[];
  fieldErrors?: Record<string, FormspreeErrorEntry[]>;
}) {
  return {
    getFormErrors: () => formErrors,
    getFieldErrors: (field: string) => fieldErrors[field] ?? [],
  };
}

describe("getFieldErrorMessage", () => {
  it("traduce los códigos conocidos al español", () => {
    const errors = createErrors({
      fieldErrors: {
        email: [{ code: "TYPE_EMAIL", message: "Email is invalid" }],
        nombre: [
          { code: "REQUIRED_FIELD_EMPTY", message: "This field is required" },
        ],
      },
    });

    expect(getFieldErrorMessage(errors, "email")).toBe(
      "Introduce un correo electrónico válido.",
    );
    expect(getFieldErrorMessage(errors, "nombre")).toBe(
      "Este campo es obligatorio.",
    );
  });

  it("usa el mensaje del servidor para errores no clasificados", () => {
    const errors = createErrors({
      fieldErrors: {
        email: [{ code: "UNSPECIFIED", message: "Custom validation failed" }],
      },
    });

    expect(getFieldErrorMessage(errors, "email")).toBe(
      "Custom validation failed",
    );
  });

  it("devuelve null si no hay errores para el campo", () => {
    expect(getFieldErrorMessage(null, "email")).toBeNull();
    expect(getFieldErrorMessage(createErrors({}), "email")).toBeNull();
  });
});

describe("getFormErrorMessage", () => {
  it("traduce los errores generales conocidos", () => {
    const errors = createErrors({
      formErrors: [{ code: "INACTIVE", message: "Form is inactive" }],
    });

    expect(getFormErrorMessage(errors)).toBe(
      "Este formulario no está activo en Formspree.",
    );
  });

  it("detecta errores de red", () => {
    const errors = createErrors({
      formErrors: [{ code: "UNSPECIFIED", message: "Failed to fetch" }],
    });

    expect(getFormErrorMessage(errors)).toBe(
      "No se pudo conectar con Formspree. Comprueba tu conexión e inténtalo de nuevo.",
    );
  });

  it("evita mensajes duplicados", () => {
    const errors = createErrors({
      formErrors: [
        { code: "UNSPECIFIED", message: "Failed to fetch" },
        { code: "UNSPECIFIED", message: "NetworkError when attempting" },
      ],
    });

    expect(getFormErrorMessage(errors)).toBe(
      "No se pudo conectar con Formspree. Comprueba tu conexión e inténtalo de nuevo.",
    );
  });

  it("devuelve un mensaje genérico para códigos desconocidos", () => {
    const errors = createErrors({
      formErrors: [{ code: "INACTIVE", message: "Inactive" }],
    });

    expect(getFormErrorMessage(errors)).toBe(
      "Este formulario no está activo en Formspree.",
    );
    expect(getFormErrorMessage(createErrors({}))).toBeNull();
  });
});
