import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { JOURNAL_ARTICLES } from '../../data/editorials';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { JournalCategory } from '../../types';

const CATEGORIES: Array<'All' | JournalCategory> = [
  'All',
  'Fashion',
  'Architecture',
  'Craftsmanship',
  'Photography',
];

export default function JournalPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalCategory>('All');
  const containerRef = useRef<HTMLDivElement>(null);

  useGsapReveal(containerRef, [selectedCategory]);

  usePageMeta({
    title: 'Editorial Journal — VÉRANE',
    description:
      'Essays on brutalist architecture, uncanvassed tailoring, vegetable-tanned leather, and monochromatic textile photography.',
  });

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const lead = filteredArticles[0];
  const rest = filteredArticles.slice(1);

  return (
    <div ref={containerRef} className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 lg:py-20">
      <header data-gsap-hero className="border-b border-[rgba(17,17,16,0.12)] pb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">VÉRANE Publication</p>
        <h1 className="mt-3 font-editorial text-4xl sm:text-6xl font-normal text-[#111110]">
          Editorial Journal
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4843]">
          Dispatches from our studios in Paris, Milan, and Kyoto examining proportion, material permanence, and architectural light.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter journal essays by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`h-10 px-4 text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#111110] text-[#F9F8F6]'
                  : 'border border-[rgba(17,17,16,0.18)] text-[#4A4843] hover:border-[#111110] hover:text-[#111110]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {lead && (
        <section data-gsap-reveal className="mt-14 border-b border-[rgba(17,17,16,0.1)] pb-14">
          <Link to={`/journal/${lead.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-[#EFECE6]">
              <EditorialImage
                media={lead.coverImage}
                priority
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.02]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>

            <div className="lg:col-span-5 lg:pl-6">
              <div className="flex items-center gap-2 text-xs text-[#716D66]">
                <span className="uppercase tracking-[0.16em]">{lead.category}</span>
                <span>·</span>
                <span>{lead.publishedAt}</span>
                <span>·</span>
                <span>{lead.readTime}</span>
              </div>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.1] text-[#111110] group-hover:text-[#5C4738]">
                {lead.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4843]">{lead.excerpt}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.16em] text-[#111110] underline underline-offset-4">
                Read Essay
              </p>
            </div>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <section data-gsap-reveal className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
          {rest.map((article) => (
            <Link key={article.id} to={`/journal/${article.slug}`} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                <EditorialImage
                  media={article.coverImage}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#716D66]">
                <span className="uppercase tracking-[0.14em]">{article.category}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="mt-2 font-editorial text-2xl leading-snug text-[#111110] group-hover:text-[#5C4738]">
                {article.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4843]">{article.excerpt}</p>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
