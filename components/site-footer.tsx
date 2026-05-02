export function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--line)] px-6 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto flex max-w-[680px] flex-col gap-2 font-[family:var(--font-sans)] text-sm leading-6 text-[color:var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>Context</p>
        <p>Built as a clean reading experience for the original write-up.</p>
      </div>
    </footer>
  );
}
