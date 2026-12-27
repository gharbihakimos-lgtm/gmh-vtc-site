import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SEO_PAGES, type SeoPageConfig } from '../data/seoPages';

interface SeoLandingPageProps {
  page: SeoPageConfig;
}

export function SeoLandingPage({ page }: SeoLandingPageProps) {
  const related = SEO_PAGES.filter((p) => page.relatedSlugs.includes(p.slug));

  return (
    <div>
      {/* Hero */}
      <section className="hero-grid-bg relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-[#F5E6B3]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à l’accueil GMH VTC
          </a>

          <div className="mt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1.5 text-xs font-semibold text-[#F5E6B3]">
              <Sparkles className="h-3.5 w-3.5" />
              {page.badge}
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
              {page.h1} <span className="gold-gradient-text">{page.h1Highlight}</span>
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {page.intro}
            </p>

            {/* Quick metrics */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="glass-panel rounded-2xl p-4">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                <p className="mt-2 text-xs text-slate-400">Temps indicatif</p>
                <p className="text-sm font-bold text-white">{page.duration}</p>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <MapPin className="h-4 w-4 text-[#D4AF37]" />
                <p className="mt-2 text-xs text-slate-400">Zone / Distance</p>
                <p className="text-sm font-bold text-white">{page.distance}</p>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                <p className="mt-2 text-xs text-slate-400">Tarification</p>
                <p className="text-sm font-bold text-[#F5E6B3]">{page.priceFrom}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-4 text-sm font-bold text-[#0B1120] shadow-lg shadow-[#D4AF37]/25 transition-colors hover:bg-[#E5C158]"
              >
                Réserver &amp; payer sur gmhmotors.fr/vtc
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/50"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                Appeler {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Details & Highlights */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {page.sections.map((section) => (
                <article key={section.title} className="glass-panel rounded-3xl p-7">
                  <h2 className="text-xl font-bold text-white">{section.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{section.content}</p>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-5">
              <div className="glass-panel-gold rounded-3xl p-7">
                <h2 className="text-lg font-bold text-white">Inclus dans votre course</h2>
                <ul className="mt-5 space-y-3 text-sm text-slate-200">
                  {page.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#0B1120] hover:bg-[#E5C158]"
                >
                  Réserver ce trajet
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Page FAQ */}
      <section className="border-t border-white/5 bg-[#0B1120]/60 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
            Questions fréquentes
          </h2>
          <div className="mt-8 space-y-4">
            {page.pageFaq.map((f) => (
              <div key={f.question} className="glass-panel rounded-2xl p-6">
                <h3 className="text-base font-bold text-white">{f.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related SEO routes */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-white">Autres trajets populaires</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <a
                key={r.slug}
                href={r.path}
                className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#D4AF37]/50"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#E5C158]">{r.badge}</span>
                  <h3 className="mt-1.5 text-base font-bold text-white group-hover:text-[#F5E6B3]">
                    {r.navLabel}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {r.duration} • {r.priceFrom}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F5E6B3]">
                  Voir la page
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
