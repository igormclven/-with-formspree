import { cn } from "@/lib/cn";

type CodeBlockProps = {
  title?: string;
  children: string;
  className?: string;
};

export function CodeBlock({ title, children, className }: CodeBlockProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-[#171614] text-[#f4f0e6] shadow-2xl shadow-ink/10",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e26d5a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e3b341]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#5fb878]" />
        </span>
        {title ? (
          <span className="ml-2 truncate font-mono text-xs text-white/60">
            {title}
          </span>
        ) : null}
      </div>
      <pre
        tabIndex={0}
        aria-label={title ? `Bloque de código: ${title}` : "Bloque de código"}
        className="overflow-x-auto p-4 font-mono text-[0.8rem] leading-6 sm:p-5 sm:text-[0.85rem]"
      >
        <code>{children}</code>
      </pre>
    </div>
  );
}
