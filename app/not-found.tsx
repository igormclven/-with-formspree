import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Página no encontrada",
  description: "La página que buscas no existe o se ha movido.",
  path: "/404",
});

export default function NotFound() {
  return (
    <section className="hero-backdrop">
      <div className="mx-auto flex max-w-6xl flex-col items-start px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <p className="font-mono text-sm font-semibold tracking-[0.2em] text-accent uppercase">
          Error 404
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
          Esta página no existe
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          Puede que el enlace esté mal escrito o que la página se haya movido.
          Vuelve a la portada o consulta la guía para encontrar lo que buscabas.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent"
          >
            Volver a la portada
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/guia"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-muted/60 hover:bg-surface-muted"
          >
            Ver la guía
          </Link>
        </div>
      </div>
    </section>
  );
}
