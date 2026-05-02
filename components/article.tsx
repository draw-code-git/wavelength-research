import { Fragment } from "react";
import type { ArticleBlock, ArticleDocument } from "@/lib/article-content";

function renderBlock(block: ArticleBlock) {
  switch (block.type) {
    case "paragraph":
      return <p className="article-copy">{block.content}</p>;
    case "quote":
      return (
        <blockquote className="border-l border-[color:var(--line)] pl-5 font-[family:var(--font-sans)] text-[1.0625rem] leading-[1.7] text-[color:var(--accent)] sm:pl-6 sm:text-[1.125rem]">
          {block.content}
        </blockquote>
      );
    case "unordered-list":
      return (
        <ul className="article-copy list-disc space-y-3">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ordered-list":
      return (
        <ol className="article-copy list-decimal space-y-3">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] px-5 py-4 font-[family:var(--font-sans)] text-[0.95rem] leading-[1.65] text-[color:var(--accent)] shadow-[0_10px_30px_rgba(39,34,24,0.04)] sm:px-6">
          {block.content}
        </div>
      );
    default:
      return null;
  }
}

export function Article({ article }: { article: ArticleDocument }) {
  return (
    <article className="mx-auto max-w-[680px]">
      <header className="mb-12 border-b border-[color:var(--line)] pb-8 sm:mb-16 sm:pb-10">
        <p className="font-[family:var(--font-sans)] text-[0.7rem] uppercase tracking-[0.22em] text-[color:var(--muted)] sm:text-xs sm:tracking-[0.26em]">
          Long-form Note
        </p>
        <h1 className="mt-4 text-balance text-[2.5rem] leading-[1.08] tracking-[-0.03em] text-[color:var(--accent)] sm:mt-6 sm:text-[3.25rem]">
          {article.title}
        </h1>
        <p className="mt-6 max-w-[38rem] text-[1.0625rem] leading-[1.6] text-[color:var(--muted)] sm:text-[1.1875rem]">
          {article.subtitle}
        </p>
        <div className="mt-6 flex flex-col gap-2 font-[family:var(--font-sans)] text-sm leading-6 text-[color:var(--muted)] sm:mt-8 sm:flex-row sm:items-center sm:gap-3">
          <span>{article.author}</span>
          <span className="hidden sm:inline">·</span>
          <span>{article.date}</span>
        </div>
      </header>

      <div className="space-y-12 sm:space-y-14">
        {article.sections.map((section) => (
          <section key={section.id} className="space-y-6 sm:space-y-8">
            <div className="space-y-2 sm:space-y-3">
              <h2 className="font-[family:var(--font-sans)] text-[1.625rem] font-semibold leading-[1.2] tracking-[-0.025em] text-[color:var(--accent)] sm:text-[2rem]">
                {section.title}
              </h2>
              {section.subtitle ? (
                <p className="font-[family:var(--font-sans)] text-[0.75rem] uppercase tracking-[0.2em] text-[color:var(--muted)] sm:text-sm sm:tracking-[0.22em]">
                  {section.subtitle}
                </p>
              ) : null}
            </div>

            <div className="space-y-4 sm:space-y-6">
              {section.blocks.map((block, index) => (
                <Fragment key={`${section.id}-${index}`}>{renderBlock(block)}</Fragment>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
