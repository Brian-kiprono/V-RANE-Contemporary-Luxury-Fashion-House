import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — VÉRANE',
    description: 'The requested page could not be found in the VÉRANE archive.',
  });

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-[#716D66]">404</p>
      <h1 className="mt-3 font-editorial text-4xl sm:text-5xl text-[#111110]">
        Archive Page Not Found
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#4A4843]">
        The silhouette or editorial plate you requested has moved or does not exist.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="inline-flex h-11 items-center bg-[#111110] px-7 text-xs uppercase tracking-[0.16em] text-[#F9F8F6]"
        >
          Return Home
        </Link>
        <Link
          to="/collections"
          className="inline-flex h-11 items-center border border-[#111110] px-7 text-xs uppercase tracking-[0.16em]"
        >
          View Collections
        </Link>
      </div>
    </div>
  );
}
