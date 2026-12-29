import Link from "next/link";

import { ArrowUpRightIcon, MailIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

const resourceLinks = [
  { href: "https://formspree.io", label: "Formspree" },
  { href: "https://nextjs.org", label: "Next.js" },
  {
    href: "https://formspree.io/guides/nextjs/",
    label: "Guía oficial de Formspree",
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr] lg:px-8">
        <div className="max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-surface">
              <MailIcon className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              {siteConfig.shortName}
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {siteConfig.description}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Basado en el ejemplo original{" "}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.8em] text-foreground">
              with-formspree
            </code>{" "}
            de Vercel.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
              Explorar
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
              Recursos
            </h2>
            <ul className="mt-4 space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    <span className="sr-only">
                      (se abre en una nueva pestaña)
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}.
          </p>
          <p>Hecho con Next.js, React, Tailwind CSS y Formspree.</p>
        </div>
      </div>
    </footer>
  );
}
