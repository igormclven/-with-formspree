import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/components/contact-form";
import { ContactSection } from "@/components/contact-section";

type FetchMock = ReturnType<typeof vi.fn>;

function mockFetchResponse(body: unknown): FetchMock {
  const fetchMock = vi.fn().mockResolvedValue({
    json: async () => body,
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function fillValidContactForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^Nombre/), "Ana Torres");
  await user.type(screen.getByLabelText(/^Email/), "ana@example.com");
  await user.selectOptions(
    screen.getByLabelText(/^Asunto/),
    "Consulta general",
  );
  await user.type(
    screen.getByLabelText(/^Mensaje/),
    "Hola, me gustaría recibir más información.",
  );
  await user.click(screen.getByLabelText(/Acepto que mis datos/));
}

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID;
  delete process.env.NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID;
  delete process.env.NEXT_PUBLIC_FORM;
});

describe("ContactForm", () => {
  it("muestra errores de validación y enfoca el primer campo inválido", async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchResponse({ next: "/" });

    render(<ContactForm formId="contactotest" />);
    await user.click(screen.getByRole("button", { name: /Enviar mensaje/ }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Revisa los campos marcados");
    expect(screen.getByText(/Nombre: Escribe tu nombre\./)).toBeInTheDocument();
    expect(document.getElementById("contacto-nombre-error")).toHaveTextContent(
      "Escribe tu nombre.",
    );
    expect(
      document.getElementById("contacto-consentimiento-error"),
    ).toHaveTextContent(
      "Debes aceptar el uso de tus datos para enviar el mensaje.",
    );

    const nameInput = screen.getByLabelText(/^Nombre/);
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(nameInput).toHaveFocus());
    expect(fetchMock).not.toHaveBeenCalled();

    await user.type(nameInput, "Ana");
    expect(
      document.getElementById("contacto-nombre-error"),
    ).not.toBeInTheDocument();
    expect(nameInput).not.toHaveAttribute("aria-invalid");
  });

  it("envía los datos, muestra el éxito y permite reiniciar el formulario", async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchResponse({ next: "/gracias" });

    render(<ContactForm formId="contactotest" />);
    await fillValidContactForm(user);
    await user.click(screen.getByRole("button", { name: /Enviar mensaje/ }));

    const successHeading = await screen.findByRole("heading", {
      name: "Mensaje enviado",
    });
    await waitFor(() => expect(successHeading).toHaveFocus());

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [
      string,
      RequestInit & { body: FormData },
    ];
    expect(url).toBe("https://formspree.io/f/contactotest");
    expect(init.method).toBe("POST");
    expect(init.body.get("nombre")).toBe("Ana Torres");
    expect(init.body.get("email")).toBe("ana@example.com");
    expect(init.body.get("asunto")).toBe("Consulta general");
    expect(init.body.get("consentimiento")).toBe("on");
    expect(init.body.get("_subject")).toBe("Nuevo mensaje desde la web");

    await user.click(
      screen.getByRole("button", { name: "Enviar otro mensaje" }),
    );

    const nameInput = screen.getByLabelText(/^Nombre/);
    expect(nameInput).toHaveValue("");
    await waitFor(() => expect(nameInput).toHaveFocus());
  });

  it("muestra los errores de Formspree traducidos y enfoca el resumen", async () => {
    const user = userEvent.setup();
    mockFetchResponse({
      errors: [
        {
          field: "email",
          code: "TYPE_EMAIL",
          message: "Email is invalid",
        },
        { code: "INACTIVE", message: "Form is inactive" },
      ],
    });

    render(<ContactForm formId="contactotest" />);
    await fillValidContactForm(user);
    await user.click(screen.getByRole("button", { name: /Enviar mensaje/ }));

    const alert = await screen.findByRole("alert");
    await waitFor(() => expect(alert).toHaveFocus());
    expect(alert).toHaveTextContent("No se pudo enviar el formulario");
    expect(alert).toHaveTextContent(
      "Este formulario no está activo en Formspree.",
    );
    expect(
      screen.getByText("Email: Introduce un correo electrónico válido."),
    ).toBeInTheDocument();
    expect(document.getElementById("contacto-email-error")).toHaveTextContent(
      "Introduce un correo electrónico válido.",
    );
  });

  it("traduce los errores de red", async () => {
    const user = userEvent.setup();
    const fetchMock = vi
      .fn()
      .mockRejectedValue(new TypeError("Failed to fetch"));
    vi.stubGlobal("fetch", fetchMock);

    render(<ContactForm formId="contactotest" />);
    await fillValidContactForm(user);
    await user.click(screen.getByRole("button", { name: /Enviar mensaje/ }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(
      "No se pudo conectar con Formspree. Comprueba tu conexión e inténtalo de nuevo.",
    );
  });

  it("deshabilita el formulario mientras se envía", async () => {
    const user = userEvent.setup();
    let resolveFetch!: (value: { json: () => Promise<unknown> }) => void;
    const pendingFetch = new Promise<{ json: () => Promise<unknown> }>(
      (resolve) => {
        resolveFetch = resolve;
      },
    );
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(pendingFetch));

    render(<ContactForm formId="contactotest" />);
    await fillValidContactForm(user);
    await user.click(screen.getByRole("button", { name: /Enviar mensaje/ }));

    expect(screen.getByRole("button", { name: /Enviando…/ })).toBeDisabled();
    expect(screen.getByLabelText(/^Nombre/)).toBeDisabled();
    expect(screen.getByLabelText(/^Email/)).toBeDisabled();

    await act(async () => {
      resolveFetch({ json: async () => ({ next: "/gracias" }) });
    });

    expect(
      await screen.findByRole("heading", { name: "Mensaje enviado" }),
    ).toBeInTheDocument();
  });
});

describe("ContactSection", () => {
  it("muestra el modo demo cuando no hay ID de contacto", () => {
    render(<ContactSection />);

    expect(
      screen.getByRole("heading", {
        name: "Formulario de contacto sin configurar",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/NEXT_PUBLIC_FORMSPREE_CONTACT_ID=tu_formulario/),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("textbox", { name: /^Nombre/ }),
    ).not.toBeInTheDocument();
  });

  it("muestra el formulario cuando hay un ID configurado", () => {
    process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID = "contactotest";
    render(<ContactSection />);

    expect(screen.getByLabelText(/^Nombre/)).toBeInTheDocument();
    expect(
      screen.queryByText(/Formulario de contacto sin configurar/),
    ).not.toBeInTheDocument();
  });
});
