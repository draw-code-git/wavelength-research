import { Article } from "@/components/article";
import { ReadingProgress } from "@/components/reading-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { article } from "@/lib/article-content";

export default function Page() {
  return (
    <div className="min-h-screen">
      <ReadingProgress />
      <SiteHeader title={article.title} />
      <main className="px-6 pb-24 pt-24 sm:px-8 sm:pb-28 sm:pt-28">
        <Article article={article} />
      </main>
      <SiteFooter />
    </div>
  );
}
