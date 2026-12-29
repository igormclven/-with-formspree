"use client";

import { useForm } from "@formspree/react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  errorTextClass,
  hintClass,
  inputBaseClass,
  inputErrorClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/form-styles";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckIcon,
  LoaderIcon,
} from "@/components/icons";
import { cn } from "@/lib/cn";
import { getFieldErrorMessage, getFormErrorMessage } from "@/lib/form-errors";
import {
  CONTACT_LIMITS,
  CONTACT_SUBJECTS,
  validateContactForm,
  type ContactFieldErrors,
  type ContactFieldName,
} from "@/lib/validation";

type ContactFormValues = {
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
  consentimiento: string;
  _gotcha: string;
};

const FIELDS: ReadonlyArray<{ name: ContactFieldName; label: string }> = [
  { name: "nombre", label: "Nombre" },
  { name: "email", label: "Email" },
  { name: "asunto", label: "Asunto" },
  { name: "mensaje", label: "Mensaje" },
  { name: "consentimiento", label: "Consentimiento" },
];

const FIELD_IDS: Record<ContactFieldName, string> = {
  nombre: "contacto-nombre",
  email: "contacto-email",
  asunto: "contacto-asunto",
  mensaje: "contacto-mensaje",
  consentimiento: "contacto-consentimiento",
};

export function ContactForm({ formId }: { formId: string }) {
  const [state, submit, reset] = useForm<ContactFormValues>(formId, {
    data: { _subject: "Nuevo mensaje desde la web" },
  });
  const [clientErrors, setClientErrors] = useState<ContactFieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const pendingFocusRef = useRef<ContactFieldName | null>(null);
  const focusFormAfterResetRef = useRef(false);

  useEffect(() => {
    if (state.succeeded) {
      successHeadingRef.current?.focus();
    } else if (focusFormAfterResetRef.current) {
      focusFormAfterResetRef.current = false;
      const field = formRef.current?.elements.namedItem("nombre");
      if (field instanceof HTMLElement) {
        field.focus();
      }
    }
  }, [state.succeeded]);

  useEffect(() => {
    if (state.errors) {
      errorSummaryRef.current?.focus();
    }
  }, [state.errors]);

  useEffect(() => {
    const fieldName = pendingFocusRef.current;
    if (!fieldName) {
      return;
    }

    pendingFocusRef.current = null;
    const field = formRef.current?.elements.namedItem(fieldName);
    if (field instanceof HTMLElement) {
      field.focus();
    }
  }, [clientErrors]);

  const serverFormError = getFormErrorMessage(state.errors);
  const fieldErrors: Partial<Record<ContactFieldName, string>> = {};

  for (const { name } of FIELDS) {
    const message =
      clientErrors[name] ?? getFieldErrorMessage(state.errors, name);
    if (message) {
      fieldErrors[name] = message;
    }
  }

  const errorEntries = FIELDS.flatMap(({ name, label }) => {
    const message = fieldErrors[name];
    return message ? [{ name, label, message }] : [];
  });
  const hasErrors = errorEntries.length > 0 || serverFormError !== null;
  const showErrors = hasErrors && !state.submitting;

  function handleFormChange(event: ChangeEvent<HTMLFormElement>) {
    const target = event.target;
    if (!(
      target instanceof HTMLInputElement ||
      target instanceof HTMLSelectElement ||
      target instanceof HTMLTextAreaElement
    )) {
      return;
    }

    const fieldName = target.name as ContactFieldName;
    if (!(fieldName in clientErrors)) {
      return;
    }

    setClientErrors((current) => {
      if (!(fieldName in current)) {
        return current;
      }

      const next = { ...current };
      delete next[fieldName];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (state.submitting) {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);

    for (const field of ["nombre", "email", "asunto", "mensaje"]) {
      const value = data.get(field);
      if (typeof value === "string") {
        data.set(field, value.trim());
      }
    }

    const errors = validateContactForm(data);
    const firstInvalid = FIELDS.find(({ name }) => errors[name])?.name;

    if (firstInvalid) {
      pendingFocusRef.current = firstInvalid;
      setClientErrors(errors);
      return;
    }

    setClientErrors({});
    void submit(data);
  }

  function handleReset() {
    focusFormAfterResetRef.current = true;
    setClientErrors({});
    reset();
  }

  if (state.succeeded) {
    return (
      <div className="rounded-2xl border border-success/25 bg-surface p-5 shadow-sm sm:p-8">
        <div role="status" aria-live="polite">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
            <CheckIcon className="h-6 w-6" />
          </span>
          <h3
            ref={successHeadingRef}
            tabIndex={-1}
            className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground focus:outline-none"
          >
            Mensaje enviado
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Gracias por escribir. Te responderemos lo antes posible.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className={cn(secondaryButtonClass, "mt-6")}
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        onChange={handleFormChange}
        noValidate
        aria-busy={state.submitting}
        aria-describedby={showErrors ? "contacto-errores" : undefined}
      >
        {showErrors ? (
          <div
            id="contacto-errores"
            ref={errorSummaryRef}
            tabIndex={-1}
            role="alert"
            className="mb-5 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger focus:outline-none sm:mb-6"
          >
            <div className="flex items-start gap-3">
              <AlertCircleIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="min-w-0">
                <p className="font-semibold">
                  {serverFormError
                    ? "No se pudo enviar el formulario"
                    : "Revisa los campos marcados"}
                </p>
                <p className="mt-1 leading-relaxed">
                  {serverFormError ?? "Hay información pendiente o incorrecta."}
                </p>
                {errorEntries.length > 0 ? (
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    {errorEntries.map(({ name, label, message }) => (
                      <li key={name}>
                        <a
                          href={`#${FIELD_IDS[name]}`}
                          className="underline underline-offset-2 hover:no-underline"
                        >
                          {label}: {message}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <fieldset
          disabled={state.submitting}
          className="m-0 min-w-0 space-y-5 border-0 p-0"
        >
          <legend className="sr-only">Datos del mensaje</legend>

          <p className="text-xs text-muted">
            Los campos marcados con{" "}
            <span aria-hidden="true" className="font-semibold text-accent">
              *
            </span>{" "}
            son obligatorios.
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={FIELD_IDS.nombre} className={labelClass}>
                Nombre{" "}
                <span aria-hidden="true" className="text-accent">
                  *
                </span>
              </label>
              <input
                id={FIELD_IDS.nombre}
                name="nombre"
                type="text"
                autoComplete="name"
                required
                maxLength={CONTACT_LIMITS.nameMax}
                placeholder="Tu nombre"
                aria-invalid={fieldErrors.nombre ? true : undefined}
                aria-describedby={
                  fieldErrors.nombre ? "contacto-nombre-error" : undefined
                }
                className={cn(
                  inputBaseClass,
                  fieldErrors.nombre && inputErrorClass,
                  "mt-2",
                )}
              />
              {fieldErrors.nombre ? (
                <p id="contacto-nombre-error" className={errorTextClass}>
                  <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{fieldErrors.nombre}</span>
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor={FIELD_IDS.email} className={labelClass}>
                Email{" "}
                <span aria-hidden="true" className="text-accent">
                  *
                </span>
              </label>
              <input
                id={FIELD_IDS.email}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="tu@email.com"
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={
                  fieldErrors.email ? "contacto-email-error" : undefined
                }
                className={cn(
                  inputBaseClass,
                  fieldErrors.email && inputErrorClass,
                  "mt-2",
                )}
              />
              {fieldErrors.email ? (
                <p id="contacto-email-error" className={errorTextClass}>
                  <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{fieldErrors.email}</span>
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor={FIELD_IDS.asunto} className={labelClass}>
              Asunto{" "}
              <span aria-hidden="true" className="text-accent">
                *
              </span>
            </label>
            <select
              id={FIELD_IDS.asunto}
              name="asunto"
              required
              defaultValue=""
              aria-invalid={fieldErrors.asunto ? true : undefined}
              aria-describedby={
                fieldErrors.asunto ? "contacto-asunto-error" : undefined
              }
              className={cn(
                inputBaseClass,
                fieldErrors.asunto && inputErrorClass,
                "mt-2",
              )}
            >
              <option value="">Selecciona un asunto</option>
              {CONTACT_SUBJECTS.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            {fieldErrors.asunto ? (
              <p id="contacto-asunto-error" className={errorTextClass}>
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{fieldErrors.asunto}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.mensaje} className={labelClass}>
              Mensaje{" "}
              <span aria-hidden="true" className="text-accent">
                *
              </span>
            </label>
            <textarea
              id={FIELD_IDS.mensaje}
              name="mensaje"
              rows={5}
              required
              minLength={CONTACT_LIMITS.messageMin}
              maxLength={CONTACT_LIMITS.messageMax}
              placeholder="Cuéntanos en qué podemos ayudarte."
              aria-invalid={fieldErrors.mensaje ? true : undefined}
              aria-describedby={
                fieldErrors.mensaje
                  ? "contacto-mensaje-hint contacto-mensaje-error"
                  : "contacto-mensaje-hint"
              }
              className={cn(
                inputBaseClass,
                fieldErrors.mensaje && inputErrorClass,
                "mt-2 min-h-32 resize-y",
              )}
            />
            <p id="contacto-mensaje-hint" className={hintClass}>
              Mínimo {CONTACT_LIMITS.messageMin} caracteres, máximo{" "}
              {CONTACT_LIMITS.messageMax}.
            </p>
            {fieldErrors.mensaje ? (
              <p id="contacto-mensaje-error" className={errorTextClass}>
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{fieldErrors.mensaje}</span>
              </p>
            ) : null}
          </div>

          <div>
            <div className="flex items-start gap-2.5">
              <input
                id={FIELD_IDS.consentimiento}
                name="consentimiento"
                type="checkbox"
                required
                aria-invalid={fieldErrors.consentimiento ? true : undefined}
                aria-describedby={
                  fieldErrors.consentimiento
                    ? "contacto-consentimiento-error"
                    : undefined
                }
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-accent"
              />
              <label
                htmlFor={FIELD_IDS.consentimiento}
                className="text-sm leading-relaxed text-muted"
              >
                Acepto que mis datos se usen para responder a esta consulta.{" "}
                <span aria-hidden="true" className="font-semibold text-accent">
                  *
                </span>
              </label>
            </div>
            {fieldErrors.consentimiento ? (
              <p id="contacto-consentimiento-error" className={errorTextClass}>
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{fieldErrors.consentimiento}</span>
              </p>
            ) : null}
          </div>

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contacto-gotcha">
              No rellenes este campo si eres una persona
            </label>
            <input
              id="contacto-gotcha"
              name="_gotcha"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              Los datos se envían directamente a Formspree mediante tu ID
              público de formulario.
            </p>
            <button
              type="submit"
              disabled={state.submitting}
              className={cn(
                primaryButtonClass,
                "w-full shrink-0 whitespace-nowrap sm:w-auto",
              )}
            >
              {state.submitting ? (
                <>
                  <LoaderIcon className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                  Enviando…
                </>
              ) : (
                <>
                  Enviar mensaje
                  <ArrowRightIcon className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </fieldset>

        <p className="sr-only" role="status" aria-live="polite">
          {state.submitting ? "Enviando mensaje…" : ""}
        </p>
      </form>
    </div>
  );
}
