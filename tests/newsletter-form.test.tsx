import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NewsletterForm } from "@/components/newsletter-form";

function mockFetchResponse(body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => body,
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("NewsletterForm", () => {
  it("valida el email antes de enviar", async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchResponse({ next: "/" });

    render(<NewsletterForm formId="newslettertest" />);
    await user.click(screen.getByRole("button", { name: "Suscribirme" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Revisa tu correo electrónico");
    expect(document.getElementById("newsletter-email-error")).toHaveTextContent(
      "Escribe tu correo electrónico.",
    );
    expect(screen.getByLabelText("Correo electrónico")).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envía la suscripción y permite reiniciar", async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchResponse({ next: "/gracias" });

    render(<NewsletterForm formId="newslettertest" />);
    await user.type(
      screen.getByLabelText("Correo electrónico"),
      "ana@example.com",
    );
    await user.click(screen.getByRole("button", { name: "Suscribirme" }));

    const successHeading = await screen.findByRole("heading", {
      name: "Suscripción recibida",
    });
    await waitFor(() => expect(successHeading).toHaveFocus());

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [
      string,
      RequestInit & { body: FormData },
    ];
    expect(url).toBe("https://formspree.io/f/newslettertest");
    expect(init.body.get("email")).toBe("ana@example.com");
    expect(init.body.get("_subject")).toBe("Nueva suscripción a la newsletter");

    await user.click(
      screen.getByRole("button", { name: "Suscribir otro correo" }),
    );

    const emailInput = screen.getByLabelText("Correo electrónico");
    expect(emailInput).toHaveValue("");
    await waitFor(() => expect(emailInput).toHaveFocus());
  });

  it("muestra el error de Formspree en español", async () => {
    const user = userEvent.setup();
    mockFetchResponse({
      errors: [{ code: "FORM_NOT_FOUND", message: "Form not found" }],
    });

    render(<NewsletterForm formId="newslettertest" />);
    await user.type(
      screen.getByLabelText("Correo electrónico"),
      "ana@example.com",
    );
    await user.click(screen.getByRole("button", { name: "Suscribirme" }));

    const alert = await screen.findByRole("alert");
    await waitFor(() => expect(alert).toHaveFocus());
    expect(alert).toHaveTextContent(
      "El formulario no está configurado correctamente. Revisa el ID de Formspree.",
    );
  });
});
