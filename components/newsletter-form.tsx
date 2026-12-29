"use client";

import { useForm } from "@formspree/react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { AlertCircleIcon, CheckIcon, LoaderIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { getFieldErrorMessage, getFormErrorMessage } from "@/lib/form-errors";
import {
  validateNewsletterForm,
  type NewsletterFieldErrors,
} from "@/lib/validation";

type NewsletterFormValues = {
  email: string;
  _gotcha: string;
};

const EMAIL_ID = "newsletter-email";
const EMAIL_ERROR_ID = "newsletter-email-error";
const ERROR_SUMMARY_ID = "newsletter-errores";

export function NewsletterForm({ formId }: { formId: string }) {
  const [state, submit, reset] = useForm<NewsletterFormValues>(formId, {
    data: { _subject: "Nueva suscripción a la newsletter" },
  });
  const [clientErrors, setClientErrors] = useState<NewsletterFieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const pendingFocusRef = useRef(false);
  const focusFormAfterResetRef = useRef(false);

  useEffect(() => {
    if (state.succeeded) {
      successHeadingRef.current?.focus();
    } else if (focusFormAfterResetRef.current) {
      focusFormAfterResetRef.current = false;
      emailRef.current?.focus();
    }
  }, [state.succeeded]);

  useEffect(() => {
    if (state.errors) {
      errorSummaryRef.current?.focus();
    }
  }, [state.errors]);

  useEffect(() => {
    if (!pendingFocusRef.current) {
      return;
    }

    pendingFocusRef.current = false;
    emailRef.current?.focus();
  }, [clientErrors]);

  const serverFormError = getFormErrorMessage(state.errors);
  const emailError =
    clientErrors.email ?? getFieldErrorMessage(state.errors, "email");
  const hasErrors = Boolean(emailError || serverFormError);
  const showErrors = hasErrors && !state.submitting;

  function handleFormChange(event: ChangeEvent<HTMLFormElement>) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.name !== "email") {
      return;
    }

    setClientErrors((current) => {
      if (!current.email) {
        return current;
      }

      return {};
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (state.submitting) {
      return;
    }

    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    if (typeof email === "string") {
      data.set("email", email.trim());
    }

    const errors = validateNewsletterForm(data);

    if (errors.email) {
      pendingFocusRef.current = true;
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
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-7"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white">
          <CheckIcon className="h-5 w-5" />
        </span>
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-4 font-display text-2xl font-semibold tracking-tight text-white focus:outline-none"
        >
          Suscripción recibida
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/75">
          Gracias por suscribirte. Te escribiremos cuando publiquemos la próxima
          entrada.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-5 inline-flex items-center justify-center rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Suscribir otro correo
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onChange={handleFormChange}
      noValidate
      aria-busy={state.submitting}
      aria-describedby={showErrors ? ERROR_SUMMARY_ID : undefined}
      className="w-full"
    >
      {showErrors ? (
        <div
          id={ERROR_SUMMARY_ID}
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-4 rounded-xl border border-[#fca5a5]/40 bg-[#4a1515]/80 p-4 text-sm text-[#fee2e2] focus:outline-none"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="min-w-0">
              <p className="font-semibold">
                {serverFormError
                  ? "No se pudo completar la suscripción"
                  : "Revisa tu correo electrónico"}
              </p>
              <p className="mt-1 leading-relaxed">
                {serverFormError ?? "El correo electrónico no es válido."}
              </p>
              {emailError && serverFormError ? (
                <p className="mt-1 leading-relaxed">
                  <a
                    href={`#${EMAIL_ID}`}
                    className="underline underline-offset-2 hover:no-underline"
                  >
                    {emailError}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <fieldset
        disabled={state.submitting}
        className="m-0 min-w-0 border-0 p-0"
      >
        <legend className="sr-only">Suscripción a la newsletter</legend>
        <label
          htmlFor={EMAIL_ID}
          className="block text-sm font-medium text-white/85"
        >
          Correo electrónico
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            ref={emailRef}
            id={EMAIL_ID}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="tu@email.com"
            aria-invalid={emailError ? true : undefined}
            aria-describedby={
              emailError
                ? `${EMAIL_ID}-hint ${EMAIL_ERROR_ID}`
                : `${EMAIL_ID}-hint`
            }
            className={cn(
              "w-full flex-1 rounded-lg border bg-white px-3.5 py-3 text-[0.95rem] text-ink shadow-xs transition-colors placeholder:text-muted/60 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-70",
              emailError
                ? "border-[#fca5a5] hover:border-[#fca5a5]"
                : "border-white/20 hover:border-white/40",
            )}
          />
          <button
            type="submit"
            disabled={state.submitting}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#f6f3ec] px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-65"
          >
            {state.submitting ? (
              <>
                <LoaderIcon className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                Enviando…
              </>
            ) : (
              "Suscribirme"
            )}
          </button>
        </div>
        <p
          id={`${EMAIL_ID}-hint`}
          className="mt-2.5 text-xs leading-relaxed text-white/65"
        >
          Solo usaremos tu correo para enviarte la newsletter. Puedes darte de
          baja cuando quieras.
        </p>
        {emailError ? (
          <p
            id={EMAIL_ERROR_ID}
            className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[#fecaca]"
          >
            <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{emailError}</span>
          </p>
        ) : null}

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="newsletter-gotcha">
            No rellenes este campo si eres una persona
          </label>
          <input
            id="newsletter-gotcha"
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </fieldset>

      <p className="sr-only" role="status" aria-live="polite">
        {state.submitting ? "Enviando suscripción…" : ""}
      </p>
    </form>
  );
}
