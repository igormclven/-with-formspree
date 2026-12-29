import { describe, expect, it } from "vitest";

import { getFormspreeConfig, parseFormId } from "@/lib/formspree";

describe("parseFormId", () => {
  it("acepta un ID alfanumérico y elimina espacios", () => {
    expect(parseFormId("  abc123XYZ  ")).toBe("abc123XYZ");
  });

  it("extrae el ID de una URL de Formspree", () => {
    expect(parseFormId("https://formspree.io/f/mzzbqwer")).toBe("mzzbqwer");
    expect(parseFormId("https://formspree.io/f/mzzbqwer/")).toBe("mzzbqwer");
  });

  it("rechaza valores vacíos o con formato inválido", () => {
    expect(parseFormId(undefined)).toBeNull();
    expect(parseFormId("")).toBeNull();
    expect(parseFormId("   ")).toBeNull();
    expect(parseFormId("tu-formulario")).toBeNull();
    expect(parseFormId("YOUR_FORM_ID")).toBeNull();
    expect(parseFormId("https://example.com/f/abc123")).toBeNull();
    expect(parseFormId("javascript:alert(1)")).toBeNull();
  });
});

describe("getFormspreeConfig", () => {
  it("lee los IDs nuevos de contacto y newsletter", () => {
    expect(
      getFormspreeConfig({
        NEXT_PUBLIC_FORMSPREE_CONTACT_ID: "contacto123",
        NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID: "newsletter456",
      }),
    ).toEqual({
      contactFormId: "contacto123",
      newsletterFormId: "newsletter456",
    });
  });

  it("usa NEXT_PUBLIC_FORM como alias heredado solo para contacto", () => {
    expect(getFormspreeConfig({ NEXT_PUBLIC_FORM: "legacy789" })).toEqual({
      contactFormId: "legacy789",
      newsletterFormId: null,
    });
  });

  it("prioriza la variable nueva sobre el alias heredado", () => {
    expect(
      getFormspreeConfig({
        NEXT_PUBLIC_FORM: "legacy789",
        NEXT_PUBLIC_FORMSPREE_CONTACT_ID: "nuevo123",
      }).contactFormId,
    ).toBe("nuevo123");
  });

  it("devuelve null cuando no hay configuración", () => {
    expect(getFormspreeConfig({})).toEqual({
      contactFormId: null,
      newsletterFormId: null,
    });
  });
});
