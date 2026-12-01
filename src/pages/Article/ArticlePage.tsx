import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { JOURNAL_ARTICLES } from '../../data/editorials';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const containerRef = useRef<HTMLDivElement>(null);

  const articleIdx = Math.max(
    0,
    JOURNAL_ARTICLES.findIndex((a) => a.slug === slug)
  );
  const article = JOURNAL_ARTICLES[articleIdx] ?? JOURNAL_ARTICLES[0];
  const prevArticle = JOURNAL_ARTICLES[(articleIdx - 1 + JOURNAL_ARTICLES.length) % JOURNAL_ARTICLES.length];
  const nextArticle = JOURNAL_ARTICLES[(articleIdx + 1) % JOURNAL_ARTICLES.length];
  const related = JOURNAL_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  useGsapReveal(containerRef, [article.slug]);

  const articleLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      author: { '@type': 'Person', name: article.author },
      publisher: { '@type': 'Organization', name: 'VÉRANE' },
    }),
    [article]
  );

  usePageMeta({
    title: `${article.title} — VÉRANE Journal`,
    description: article.excerpt,
    structuredData: articleLd,
  });

  return (
    <article ref={containerRef} className="w-full">
      <header className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-12 pb-10">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#716D66]">
            <Link to="/journal" className="uppercase tracking-[0.16em] hover:text-[#111110]">
              Journal
            </Link>
            <span>/</span>
            <span className="uppercase tracking-[0.16em] text-[#111110]">{article.category}</span>
            <span>·</span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>

          <h1
            data-gsap-hero
            className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-[#111110] text-balance"
          >
            {article.title}
          </h1>
          <p data-gsap-hero className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A4843]">
            {article.subtitle}
          </p>
          <p data-gsap-hero className="mt-4 text-xs uppercase tracking-[0.16em] text-[#716D66]">
            By {article.author} — {article.authorRole}
          </p>
        </div>

        <figure data-gsap-hero className="mt-10">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFECE6]">
            <EditorialImage media={article.coverImage} priority className="h-full w-full" sizes="100vw" />
          </div>
          <figcaption className="mt-3 font-editorial text-xs italic text-[#716D66]">
            {article.figureCaption}
          </figcaption>
        </figure>
      </header>

      {/* Main Reading Column */}
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-8 space-y-8">
        {article.body.map((paragraph, idx) => (
          <p
            key={idx}
            className={`text-base sm:text-[17px] leading-[1.8] text-[#262523] ${
              idx === 0
                ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-[#111110]'
                : ''
            }`}
          >
            {paragraph}
          </p>
        ))}

        {/* Pull Quote with hairline top/bottom dividers */}
        <blockquote className="my-12 border-y border-[rgba(17,17,16,0.16)] py-8 text-center font-editorial text-2xl sm:text-3xl italic leading-snug text-[#111110]">
          &ldquo;{article.pullQuote}&rdquo;
        </blockquote>

        <div
          className={
            article.secondaryImage.aspectRatio === '3:4'
              ? 'mx-auto aspect-[3/4] w-full max-w-md overflow-hidden bg-[#EFECE6]'
              : 'aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]'
          }
        >
          <EditorialImage media={article.secondaryImage} className="h-full w-full" />
        </div>
      </div>

      {/* Previous / Next & Related */}
      <nav
        aria-label="Article navigation"
        className="mx-auto mt-16 max-w-[1440px] border-t border-[rgba(17,17,16,0.12)] px-5 sm:px-8 py-12"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to={`/journal/${prevArticle.slug}`}
            className="group flex items-center gap-3 text-left"
          >
            <ArrowLeft className="h-4 w-4 text-[#716D66] group-hover:text-[#111110]" strokeWidth={1.5} />
            <div>
              <span className="block text-[11px] uppercase tracking-[0.16em] text-[#716D66]">Previous Essay</span>
              <span className="font-editorial text-xl text-[#111110] group-hover:text-[#5C4738]">
                {prevArticle.title}
              </span>
            </div>
          </Link>

          <Link
            to={`/journal/${nextArticle.slug}`}
            className="group flex items-center justify-end gap-3 text-right"
          >
            <div>
              <span className="block text-[11px] uppercase tracking-[0.16em] text-[#716D66]">Next Essay</span>
              <span className="font-editorial text-xl text-[#111110] group-hover:text-[#5C4738]">
                {nextArticle.title}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 text-[#716D66] group-hover:text-[#111110]" strokeWidth={1.5} />
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-[rgba(17,17,16,0.1)] pt-12">
            <h2 className="font-editorial text-3xl text-[#111110]">Further Reading</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {related.map((rel) => (
                <Link key={rel.id} to={`/journal/${rel.slug}`} className="group grid grid-cols-12 gap-5 items-center">
                  <div className="col-span-5 aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                    <EditorialImage media={rel.coverImage} className="h-full w-full" imgClassName="group-hover:scale-[1.03]" />
                  </div>
                  <div className="col-span-7">
                    <span className="text-xs uppercase tracking-[0.14em] text-[#716D66]">
                      {rel.category} · {rel.readTime}
                    </span>
                    <h3 className="mt-1 font-editorial text-2xl text-[#111110] group-hover:text-[#5C4738]">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </article>
  );
}
