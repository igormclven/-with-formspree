import { CodeBracketIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

type UnconfiguredFormProps = {
  envVar: string;
  formName: string;
  exampleValue: string;
  variant?: "light" | "dark";
};

export function UnconfiguredForm({
  envVar,
  formName,
  exampleValue,
  variant = "light",
}: UnconfiguredFormProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed p-5 sm:p-8",
        isDark
          ? "border-white/25 bg-white/5 text-white"
          : "border-border bg-surface text-foreground",
      )}
    >
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            isDark ? "bg-white/10 text-white" : "bg-accent-soft text-accent",
          )}
        >
          <CodeBracketIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p
            className={cn(
              "text-xs font-semibold tracking-[0.16em] uppercase",
              isDark ? "text-white/65" : "text-accent",
            )}
          >
            Modo demo
          </p>
          <h3
            className={cn(
              "mt-1 font-display text-2xl font-semibold tracking-tight",
              isDark ? "text-white" : "text-foreground",
            )}
          >
            {formName} sin configurar
          </h3>
          <p
            className={cn(
              "mt-2 text-sm leading-relaxed",
              isDark ? "text-white/75" : "text-muted",
            )}
          >
            Añade tu ID de Formspree en{" "}
            <code
              className={cn(
                "rounded px-1.5 py-0.5 font-mono text-[0.8em]",
                isDark
                  ? "bg-white/10 text-white"
                  : "bg-surface-muted text-foreground",
              )}
            >
              {envVar}
            </code>{" "}
            para activar el formulario. Sin ese dato no se muestra ningún
            formulario activo ni se envían datos.
          </p>
        </div>
      </div>

      <pre
        tabIndex={0}
        aria-label="Ejemplo de configuración en .env.local"
        className={cn(
          "mt-5 overflow-x-auto rounded-xl p-4 font-mono text-xs leading-relaxed",
          isDark ? "bg-black/30 text-white/85" : "bg-ink text-[#f6f3ec]",
        )}
      >
        <code>{`# .env.local\n${envVar}=${exampleValue}`}</code>
      </pre>

      <p
        className={cn(
          "mt-3 text-xs leading-relaxed",
          isDark ? "text-white/65" : "text-muted",
        )}
      >
        En Vercel, define la variable en{" "}
        <span className="font-medium">Settings → Environment Variables</span> y
        vuelve a desplegar.
      </p>
    </div>
  );
}
