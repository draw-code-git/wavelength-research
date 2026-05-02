export function SiteHeader({ title }: { title: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/5 bg-[color:var(--background)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4 sm:px-8">
        <div className="font-[family:var(--font-sans)] text-sm font-medium tracking-[-0.015em] text-[color:var(--accent)]">
          {title}
        </div>
        <div className="font-[family:var(--font-sans)] text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
          Reading page
        </div>
      </div>
    </header>
  );
}
