import { expect, test, type Page, type Request } from "@playwright/test";

const corsHeaders = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "POST, OPTIONS",
};

type MockResult = { status?: number; body: unknown } | "abort";

async function mockFormspree(
  page: Page,
  handler: (request: Request) => MockResult | Promise<MockResult>,
) {
  await page.route("https://formspree.io/f/**", async (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers: corsHeaders });
      return;
    }

    const result = await handler(request);

    if (result === "abort") {
      await route.abort("failed");
      return;
    }

    await route.fulfill({
      status: result.status ?? 200,
      headers: { ...corsHeaders, "content-type": "application/json" },
      body: JSON.stringify(result.body),
    });
  });
}

async function fillContactForm(page: Page) {
  await page.getByLabel(/^Nombre/).fill("Ana Torres");
  await page.getByLabel(/^Email/).fill("ana@example.com");
  await page.getByLabel(/^Asunto/).selectOption("Consulta general");
  await page
    .getByLabel(/^Mensaje/)
    .fill("Hola, me gustaría recibir más información.");
  await page.getByLabel(/Acepto que mis datos/).check();
}

test.describe("Formulario de contacto", () => {
  test("envía los datos, muestra el éxito y permite reiniciar", async ({
    page,
  }) => {
    let captured: { url: string; body: string | null } | undefined;

    await mockFormspree(page, (request) => {
      captured = { url: request.url(), body: request.postData() };
      return { body: { next: "/gracias" } };
    });

    await page.goto("/contacto");
    await fillContactForm(page);
    await page.getByRole("button", { name: "Enviar mensaje" }).click();

    const successHeading = page.getByRole("heading", {
      name: "Mensaje enviado",
    });
    await expect(successHeading).toBeVisible();
    await expect(successHeading).toBeFocused();

    expect(captured?.url).toBe("https://formspree.io/f/contactotest");
    expect(captured?.body).toContain("Ana Torres");
    expect(captured?.body).toContain("ana@example.com");
    expect(captured?.body).toContain("Consulta general");
    expect(captured?.body).toContain("Nuevo mensaje desde la web");
    expect(captured?.body).toContain("_gotcha");

    await page.getByRole("button", { name: "Enviar otro mensaje" }).click();

    const nameInput = page.getByLabel(/^Nombre/);
    await expect(nameInput).toHaveValue("");
    await expect(nameInput).toBeFocused();
  });

  test("valida los campos antes de enviar y limpia los errores al corregir", async ({
    page,
  }) => {
    let requestCount = 0;
    await mockFormspree(page, () => {
      requestCount += 1;
      return { body: { next: "/gracias" } };
    });

    await page.goto("/contacto");
    await page.getByRole("button", { name: "Enviar mensaje" }).click();

    const alert = page.locator("#contacto-errores");
    await expect(alert).toContainText("Revisa los campos marcados");
    await expect(page.locator("#contacto-nombre-error")).toContainText(
      "Escribe tu nombre.",
    );
    await expect(page.locator("#contacto-email-error")).toContainText(
      "Escribe tu correo electrónico.",
    );
    await expect(page.locator("#contacto-consentimiento-error")).toContainText(
      "Debes aceptar el uso de tus datos para enviar el mensaje.",
    );

    const nameInput = page.getByLabel(/^Nombre/);
    await expect(nameInput).toHaveAttribute("aria-invalid", "true");
    await expect(nameInput).toBeFocused();
    expect(requestCount).toBe(0);

    await nameInput.fill("Ana");
    await expect(page.locator("#contacto-nombre-error")).toHaveCount(0);
    await expect(nameInput).not.toHaveAttribute("aria-invalid", "true");
  });

  test("muestra los errores de Formspree traducidos y enfoca el resumen", async ({
    page,
  }) => {
    await mockFormspree(page, () => ({
      status: 422,
      body: {
        errors: [
          {
            field: "email",
            code: "TYPE_EMAIL",
            message: "Email is invalid",
          },
          { code: "INACTIVE", message: "Form is inactive" },
        ],
      },
    }));

    await page.goto("/contacto");
    await fillContactForm(page);
    await page.getByRole("button", { name: "Enviar mensaje" }).click();

    const alert = page.locator("#contacto-errores");
    await expect(alert).toBeVisible();
    await expect(alert).toBeFocused();
    await expect(alert).toContainText("No se pudo enviar el formulario");
    await expect(alert).toContainText(
      "Este formulario no está activo en Formspree.",
    );
    await expect(alert).toContainText(
      "Email: Introduce un correo electrónico válido.",
    );
    await expect(page.locator("#contacto-email-error")).toContainText(
      "Introduce un correo electrónico válido.",
    );
    await expect(page.getByLabel(/^Email/)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("muestra un error claro cuando falla la red", async ({ page }) => {
    await mockFormspree(page, () => "abort");

    await page.goto("/contacto");
    await fillContactForm(page);
    await page.getByRole("button", { name: "Enviar mensaje" }).click();

    await expect(page.locator("#contacto-errores")).toContainText(
      "No se pudo conectar con Formspree. Comprueba tu conexión e inténtalo de nuevo.",
    );
  });
});

test.describe("Formulario de newsletter", () => {
  test("envía la suscripción y permite reiniciar", async ({ page }) => {
    let captured: { url: string; body: string | null } | undefined;

    await mockFormspree(page, (request) => {
      captured = { url: request.url(), body: request.postData() };
      return { body: { next: "/gracias" } };
    });

    await page.goto("/");
    await page.locator("#newsletter").scrollIntoViewIfNeeded();
    await page.getByLabel("Correo electrónico").fill("ana@example.com");
    await page.getByRole("button", { name: "Suscribirme" }).click();

    const successHeading = page.getByRole("heading", {
      name: "Suscripción recibida",
    });
    await expect(successHeading).toBeVisible();
    await expect(successHeading).toBeFocused();

    expect(captured?.url).toBe("https://formspree.io/f/newslettertest");
    expect(captured?.body).toContain("ana@example.com");
    expect(captured?.body).toContain("Nueva suscripción a la newsletter");

    await page.getByRole("button", { name: "Suscribir otro correo" }).click();

    const emailInput = page.getByLabel("Correo electrónico");
    await expect(emailInput).toHaveValue("");
    await expect(emailInput).toBeFocused();
  });

  test("valida el email antes de enviar", async ({ page }) => {
    let requestCount = 0;
    await mockFormspree(page, () => {
      requestCount += 1;
      return { body: { next: "/gracias" } };
    });

    await page.goto("/");
    await page.locator("#newsletter").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Suscribirme" }).click();

    const alert = page.locator("#newsletter-errores");
    await expect(alert).toContainText("Revisa tu correo electrónico");
    await expect(page.locator("#newsletter-email-error")).toContainText(
      "Escribe tu correo electrónico.",
    );
    await expect(page.getByLabel("Correo electrónico")).toBeFocused();
    expect(requestCount).toBe(0);
  });
});
