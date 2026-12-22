import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" />
      <section className="min-h-[75vh] flex items-center justify-center px-5 pt-28 pb-16 bg-ivory text-center">
        <div className="max-w-lg">
          <p className="text-xs uppercase tracking-[0.28em] text-gold font-medium">
            Error 404
          </p>
          <h1 className="mt-4 font-serif text-6xl sm:text-7xl text-burgundy">
            Page not <em className="italic text-gold">found</em>
          </h1>
          <p className="mt-4 text-sm text-muted leading-relaxed">
            The page you are looking for may have moved. Return home to continue exploring our wedding décor collections.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
