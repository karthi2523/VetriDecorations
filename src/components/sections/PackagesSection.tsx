import { useState } from 'react';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import { packageComparison, packages } from '../../data/packages';
import { buildPackageEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

function ComparisonCell({ value }: { value: boolean | string }) {
  if (typeof value === 'string') {
    return <span className="text-xs font-medium text-burgundy">{value}</span>;
  }
  return value ? (
    <Check className="w-4 h-4 text-gold mx-auto" aria-label="Included" />
  ) : (
    <Minus className="w-4 h-4 text-beige-deep mx-auto" aria-label="Not included" />
  );
}

export function PackagesSection() {
  const [showComparison, setShowComparison] = useState(true);

  return (
    <section
      id="packages"
      className="py-20 sm:py-28 bg-ivory-soft border-y border-beige-deep/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Decoration Packages"
          title="Tailored collections for"
          italicWord="every scale"
          description="Every venue and floral season is unique. Explore our configurable tiers below and request a personalized quote for your date."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 0.06}>
              <article
                className={`h-full flex flex-col p-7 border transition-all duration-300 ${
                  pkg.recommended
                    ? 'bg-burgundy text-ivory border-gold/50 shadow-[0_20px_50px_rgba(44,20,25,0.16)]'
                    : 'bg-ivory text-ink border-beige-deep hover:border-gold/70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`text-[10px] uppercase tracking-[0.24em] font-medium ${
                      pkg.recommended ? 'text-gold-light' : 'text-gold'
                    }`}
                  >
                    {pkg.tagline}
                  </p>
                  {pkg.recommended && (
                    <span className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 bg-gold/20 border border-gold-light/40 text-gold-light">
                      Popular
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-3 font-serif text-3xl ${
                    pkg.recommended ? 'text-ivory' : 'text-burgundy'
                  }`}
                >
                  {pkg.name}
                </h3>

                <p
                  className={`mt-2 text-xs uppercase tracking-[0.18em] font-medium pb-5 border-b ${
                    pkg.recommended
                      ? 'text-blush border-ivory/15'
                      : 'text-muted border-beige-deep'
                  }`}
                >
                  {pkg.priceLabel}
                </p>

                <p
                  className={`mt-5 text-sm leading-relaxed ${
                    pkg.recommended ? 'text-ivory/80' : 'text-muted'
                  }`}
                >
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-3 flex-1">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 text-sm ${
                        pkg.recommended ? 'text-ivory/90' : 'text-ink/85'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.recommended ? 'text-gold-light' : 'text-gold'
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={buildWhatsAppUrl(buildPackageEnquiryMessage(pkg.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors ${
                    pkg.recommended
                      ? 'bg-ivory text-burgundy hover:bg-gold-pale'
                      : 'bg-burgundy text-ivory hover:bg-burgundy-mid'
                  }`}
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Comparison Table Toggle */}
        <div className="mt-16">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <h3 className="font-serif text-3xl text-burgundy">Compare Collections</h3>
              <p className="text-xs text-muted mt-1">
                All elements remain customisable around your venue and priorities.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowComparison((prev) => !prev)}
              className="text-xs uppercase tracking-[0.16em] font-medium text-burgundy border border-beige-deep rounded-full px-5 py-2 hover:border-gold transition-colors"
            >
              {showComparison ? 'Hide Comparison' : 'Show Comparison'}
            </button>
          </div>

          {showComparison && (
            <div className="overflow-x-auto border border-beige-deep bg-ivory">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-beige-deep bg-beige/50">
                    <th className="py-4 px-5 font-serif text-lg font-medium text-burgundy">
                      Included Element
                    </th>
                    {packages.map((pkg) => (
                      <th
                        key={pkg.id}
                        className="py-4 px-4 text-center font-serif text-lg font-medium text-burgundy"
                      >
                        {pkg.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-deep/70">
                  {packageComparison.map((row) => (
                    <tr key={row.label} className="hover:bg-ivory-soft/60 transition-colors">
                      <td className="py-3.5 px-5 text-sm text-ink/90">{row.label}</td>
                      <td className="py-3.5 px-4 text-center">
                        <ComparisonCell value={row.essential} />
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <ComparisonCell value={row.premium} />
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <ComparisonCell value={row.luxury} />
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <ComparisonCell value={row.custom} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
