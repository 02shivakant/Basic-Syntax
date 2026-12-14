export default function Loading() {
  return (
    <div role="status" aria-label="Loading page" className="grid min-h-[70dvh] place-items-center">
      <div className="flex flex-col items-center gap-5">
        <span className="grid size-14 animate-pulse place-items-center rounded-2xl border border-border bg-card font-heading font-bold">
          <span className="gradient-text">&lt;/&gt;</span>
        </span>
        <div className="h-[3px] w-40 animate-pulse rounded-full" style={{ background: "var(--gradient)" }} />
      </div>
    </div>
  );
}