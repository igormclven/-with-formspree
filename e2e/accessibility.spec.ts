import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", name: "Portada" },
  { path: "/contacto", name: "Contacto" },
  { path: "/guia", name: "Guía" },
  { path: "/esta-pagina-no-existe", name: "404" },
] as const;

const viewports = [
  { name: "escritorio", width: 1280, height: 900 },
  { name: "móvil", width: 360, height: 800 },
] as const;

for (const viewport of viewports) {
  test.describe(`Accesibilidad en ${viewport.name}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const item of pages) {
      test(`${item.name} sin violaciones de axe`, async ({ page }) => {
        await page.goto(item.path);

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        expect(results.violations).toEqual([]);
      });
    }
  });

  test.describe(`Maquetación en ${viewport.name}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const item of pages) {
      test(`${item.name} no tiene desbordamiento horizontal ni errores de consola`, async ({
        page,
      }) => {
        const errors: string[] = [];
        page.on("console", (message) => {
          if (message.type() !== "error") {
            return;
          }

          const text = message.text();
          const expected404Error =
            item.path === "/esta-pagina-no-existe" &&
            text.includes("status of 404");
          if (!expected404Error) {
            errors.push(text);
          }
        });
        page.on("pageerror", (error) => {
          errors.push(error.message);
        });

        await page.goto(item.path);
        await page.waitForLoadState("networkidle");

        const hasOverflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth,
        );

        expect(hasOverflow).toBe(false);
        expect(errors).toEqual([]);
      });
    }
  });
}
