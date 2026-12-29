import { expect, test } from "@playwright/test";

test.describe("Sitio", () => {
  test("la portada muestra la identidad y los formularios", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(
      "Formularios con Formspree — Plantilla base para Next.js",
    );
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Formularios que funcionan sin montar un backend/,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Cuéntanos qué necesitas" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Una newsletter sencilla de verdad" }),
    ).toBeVisible();

    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(canonical).toMatch(/^http:\/\/localhost:3000\/?$/);
  });

  test("la navegación principal funciona", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", {
      name: "Navegación principal",
    });

    await nav.getByRole("link", { name: "Contacto", exact: true }).click();
    await expect(page).toHaveURL(/\/contacto$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Hablemos de tu próximo formulario",
      }),
    ).toBeVisible();

    await nav.getByRole("link", { name: "Guía", exact: true }).click();
    await expect(page).toHaveURL(/\/guia$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Guía para personalizar y publicar la plantilla",
      }),
    ).toBeVisible();

    await nav.getByRole("link", { name: "Inicio", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("la página 404 es personalizada y no se indexa", async ({ page }) => {
    const response = await page.goto("/esta-pagina-no-existe");

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "Esta página no existe" }),
    ).toBeVisible();
    const robotsMeta = page.locator('meta[name="robots"]');
    await expect(robotsMeta).toHaveCount(1);
    await expect(robotsMeta).toHaveAttribute("content", /noindex/);
    await expect(
      page.getByRole("link", { name: /Volver a la portada/ }),
    ).toBeVisible();
  });

  test("sitemap y robots incluyen la URL del sitio", async ({ request }) => {
    const sitemapResponse = await request.get("/sitemap.xml");
    expect(sitemapResponse.ok()).toBeTruthy();
    const sitemap = await sitemapResponse.text();
    expect(sitemap).toContain("http://localhost:3000/");
    expect(sitemap).toContain("http://localhost:3000/contacto");
    expect(sitemap).toContain("http://localhost:3000/guia");

    const robotsResponse = await request.get("/robots.txt");
    expect(robotsResponse.ok()).toBeTruthy();
    const robots = await robotsResponse.text();
    expect(robots).toContain("Sitemap: http://localhost:3000/sitemap.xml");
  });

  test("el enlace de salto al contenido funciona con teclado", async ({
    page,
  }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", {
      name: "Saltar al contenido",
    });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#contenido$/);
    await expect(page.locator("main#contenido")).toBeFocused();
  });
});
