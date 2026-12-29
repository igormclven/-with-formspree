import { describe, expect, it } from "vitest";

import { validateContactForm, validateNewsletterForm } from "@/lib/validation";

function createContactData(
  overrides: Partial<Record<string, string>> = {},
): FormData {
  const data = new FormData();
  const values: Record<string, string> = {
    nombre: "Ana Torres",
    email: "ana@example.com",
    asunto: "Consulta general",
    mensaje: "Hola, me gustaría recibir más información.",
    consentimiento: "on",
    ...overrides,
  };

  for (const [key, value] of Object.entries(values)) {
    data.set(key, value);
  }

  return data;
}

describe("validateContactForm", () => {
  it("acepta un formulario válido", () => {
    expect(validateContactForm(createContactData())).toEqual({});
  });

  it("acepta valores con espacios alrededor", () => {
    expect(
      validateContactForm(
        createContactData({
          nombre: "  Ana Torres  ",
          email: "  ana@example.com  ",
        }),
      ),
    ).toEqual({});
  });

  it("exige todos los campos obligatorios", () => {
    const errors = validateContactForm(
      createContactData({
        nombre: "",
        email: "",
        asunto: "",
        mensaje: "",
        consentimiento: "",
      }),
    );

    expect(errors).toEqual({
      nombre: "Escribe tu nombre.",
      email: "Escribe tu correo electrónico.",
      asunto: "Selecciona un asunto.",
      mensaje: "Escribe tu mensaje.",
      consentimiento:
        "Debes aceptar el uso de tus datos para enviar el mensaje.",
    });
  });

  it("valida longitudes y formatos", () => {
    const errors = validateContactForm(
      createContactData({
        nombre: "A",
        email: "no-es-un-email",
        asunto: "Otro inventado",
        mensaje: "Corto",
      }),
    );

    expect(errors.nombre).toBe("El nombre debe tener al menos 2 caracteres.");
    expect(errors.email).toBe("Introduce un correo electrónico válido.");
    expect(errors.asunto).toBe("Selecciona un asunto válido.");
    expect(errors.mensaje).toBe(
      "El mensaje debe tener al menos 10 caracteres.",
    );
  });

  it("rechaza valores demasiado largos", () => {
    const errors = validateContactForm(
      createContactData({
        nombre: "a".repeat(81),
        mensaje: "a".repeat(2001),
      }),
    );

    expect(errors.nombre).toBe("El nombre no puede superar los 80 caracteres.");
    expect(errors.mensaje).toBe(
      "El mensaje no puede superar los 2000 caracteres.",
    );
  });
});

describe("validateNewsletterForm", () => {
  it("acepta un email válido", () => {
    const data = new FormData();
    data.set("email", "ana@example.com");
    expect(validateNewsletterForm(data)).toEqual({});
  });

  it("rechaza emails vacíos o inválidos", () => {
    const emptyData = new FormData();
    expect(validateNewsletterForm(emptyData)).toEqual({
      email: "Escribe tu correo electrónico.",
    });

    const invalidData = new FormData();
    invalidData.set("email", "ana@");
    expect(validateNewsletterForm(invalidData)).toEqual({
      email: "Introduce un correo electrónico válido.",
    });
  });
});
