import type { ReactNode } from "react";

export function SectionHeading({
  children,
  emphasis,
  action,
}: {
  children: string;
  emphasis: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <h2 className="flex min-w-0 items-center gap-2.5 text-lg font-semibold tracking-tight text-navy sm:text-xl">
        <span className="h-5 w-1 shrink-0 rounded-full bg-fresh" aria-hidden="true" />
        <span className="min-w-0">
          {children} <span className="text-fresh">{emphasis}</span>
        </span>
      </h2>
      {action}
    </div>
  );
}
