import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Wifi,
  Plane,
  Train,
  Briefcase,
  ArrowRight,
  ExternalLink,
  Menu,
  X,
  Star,
  Smartphone,
} from 'lucide-react';
import { SITE_CONFIG } from './config/site';
import { BookingSection } from './components/BookingSection';
import { AppsSection } from './components/AppsSection';
import { FaqSection } from './components/FaqSection';
import { SeoLandingPage } from './components/SeoLandingPage';
import { SEO_PAGES, getSeoPageByPath } from './data/seoPages';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSeoPage =
    typeof window !== 'undefined' ? getSeoPageByPath(window.location.pathname) : undefined;

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070B14]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-3 group">
            <img
              src="/logo-gmh-vtc.png"
              alt="GMH VTC"
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl object-cover shadow-md shadow-black/50 ring-1 ring-white/15"
            />
            <div>
              <span className="block font-display text-lg font-extrabold tracking-tight text-white">
                GMH <span className="text-[#D4AF37]">VTC</span>
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Rennes &amp; Bretagne
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="/#applications" className="transition-colors hover:text-[#F5E6B3]">
              Applications
            </a>
            <a href="/aeroport-rennes/" className="transition-colors hover:text-[#F5E6B3]">
              Aéroport RNS
            </a>
            <a href="/gare-de-rennes/" className="transition-colors hover:text-[#F5E6B3]">
              Gare TGV
            </a>
            <a href="/vtc-entreprise-rennes/" className="transition-colors hover:text-[#F5E6B3]">
              Entreprises
            </a>
            <a href="/#faq" className="transition-colors hover:text-[#F5E6B3]">
              FAQ
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={`tel:${SITE_CONFIG.phoneHref}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#D4AF37]/40 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0B1120] transition-colors hover:bg-[#E5C158]"
            >
              Réserver
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 md:hidden"
            aria-label="Ouvrir le menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0B1120] px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium text-slate-200">
              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 py-1 text-[#F5E6B3]"
              >
                Réserver sur gmhmotors.fr/vtc
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a href="#applications" onClick={() => setMenuOpen(false)} className="py-1">
                Applications &amp; QR Codes
              </a>
              <a href="#services" onClick={() => setMenuOpen(false)} className="py-1">
                Services &amp; Trajets
              </a>
              <a href="#flotte" onClick={() => setMenuOpen(false)} className="py-1">
                Nos véhicules
              </a>
              <a href="#faq" onClick={() => setMenuOpen(false)} className="py-1">
                Questions fréquentes
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneHref}`}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-3 text-sm font-bold text-[#0B1120]"
              >
                <Phone className="h-4 w-4" />
                Appeler {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {activeSeoPage ? (
          <SeoLandingPage page={activeSeoPage} />
        ) : (
          <>
        {/* Hero */}
        <section className="hero-grid-bg relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1.5 text-xs font-semibold text-[#F5E6B3]">
                  <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  Chauffeur privé à Rennes • {SITE_CONFIG.availability}
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
                  Votre chauffeur privé <span className="gold-gradient-text">premium</span> à Rennes
                  &amp; en Bretagne
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Transferts Gare de Rennes, Aéroport Saint-Jacques, Nantes Atlantique, déplacements
                  professionnels et longue distance. Réservez en ligne sur{' '}
                  <strong className="text-white">gmhmotors.fr/vtc</strong> — et découvrez bientôt
                  nos applications <strong className="text-white">Android</strong> et{' '}
                  <strong className="text-white">Web App</strong>.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={SITE_CONFIG.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#0B1120] shadow-lg shadow-[#D4AF37]/25 transition-all hover:bg-[#E5C158]"
                  >
                    Réserver sur gmhmotors.fr/vtc
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href="#applications"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:bg-white/10"
                  >
                    <Smartphone className="h-4 w-4 text-[#D4AF37]" />
                    Voir les QR Codes Apps
                  </a>
                </div>

                {/* Trust badges */}
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 border-t border-white/10 pt-8">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-[#D4AF37]" />
                    <span className="text-xs font-medium text-slate-300">
                      Tarifs annoncés à l’avance
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-[#D4AF37]" />
                    <span className="text-xs font-medium text-slate-300">
                      Ponctualité garantie 7j/7
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                    <Wifi className="h-5 w-5 text-[#D4AF37]" />
                    <span className="text-xs font-medium text-slate-300">
                      Wi-Fi &amp; rafraîchissements
                    </span>
                  </div>
                </div>
              </div>

              {/* Hero Right Card */}
              <div className="lg:col-span-5">
                <div className="glass-panel-gold rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/50">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C158]">
                    Accès rapide
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Où souhaitez-vous aller ?
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Choisissez un trajet fréquent pour réserver sur gmhmotors.fr/vtc :
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {SITE_CONFIG.popularRoutes.slice(0, 4).map((route) => (
                      <a
                        key={`${route.from}-${route.to}`}
                        href={SITE_CONFIG.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-left transition-all hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white group-hover:text-[#F5E6B3]">
                            {route.from} → {route.to}
                          </p>
                          <p className="text-xs text-slate-400">
                            {route.duration} • {route.priceFrom}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-[#D4AF37]" />
                      </a>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
                    <span>Besoin d’un chauffeur tout de suite ?</span>
                    <a
                      href={`tel:${SITE_CONFIG.phoneHref}`}
                      className="font-bold text-[#F5E6B3] hover:underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Apps & QR Codes Section */}
        <AppsSection />

        {/* Booking & Payment Redirect Section */}
        <BookingSection />

        {/* Services & Popular Routes */}
        <section id="services" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F5E6B3]">
                Services &amp; Zones desservies
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Tous vos déplacements au départ de{' '}
                <span className="gold-gradient-text">Rennes</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Plane,
                  title: 'Transferts Aéroports',
                  desc: 'Rennes Saint-Jacques, Nantes Atlantique, Paris Orly & Roissy CDG. Suivi de vol et accueil ponctuel.',
                },
                {
                  icon: Train,
                  title: 'Gare de Rennes & Hôtels',
                  desc: 'Prise en charge directe au sortir du TGV vers le centre-ville, Atalante Beaulieu, Cesson-Sévigné ou votre hôtel.',
                },
                {
                  icon: Briefcase,
                  title: 'Entreprises & Événements',
                  desc: 'Déplacements professionnels réguliers, séminaires, mariages et mise à disposition avec chauffeur dédié.',
                },
              ].map((s) => (
                <div key={s.title} className="glass-panel rounded-3xl p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* Popular routes grid */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SITE_CONFIG.popularRoutes.map((route) => (
                <div
                  key={`${route.from}-${route.to}-grid`}
                  className="glass-panel flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F5E6B3]">
                        {route.tag}
                      </span>
                      <span className="text-xs text-slate-400">{route.duration}</span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-white">
                      {route.from} → {route.to}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-sm font-bold text-[#E5C158]">{route.priceFrom}</span>
                    <a
                      href={SITE_CONFIG.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 hover:text-[#F5E6B3]"
                    >
                      Réserver
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            {/* Dedicated SEO landing pages */}
            <div className="mt-12 rounded-3xl border border-[#D4AF37]/20 bg-slate-950/50 p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Guides &amp; pages dédiées par trajet
                  </h3>
                  <p className="text-xs text-slate-400">
                    Consultez nos informations détaillées sur nos transferts les plus demandés :
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {SEO_PAGES.map((p) => (
                  <a
                    key={p.slug}
                    href={p.path}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 hover:text-[#F5E6B3]"
                  >
                    {p.navLabel}
                    <ArrowRight className="h-3 w-3 text-[#D4AF37]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fleet Section */}
        <section
          id="flotte"
          className="border-y border-white/5 bg-[#0B1120]/70 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F5E6B3]">
                Confort &amp; Flotte
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Des véhicules adaptés à chaque <span className="gold-gradient-text">besoin</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {SITE_CONFIG.vehicles.map((v) => (
                <div
                  key={v.id}
                  className="glass-panel-gold rounded-3xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white">{v.name}</h3>
                    <p className="mt-1 text-xs font-medium text-[#E5C158]">{v.examples}</p>
                    <div className="mt-4 flex gap-4 text-xs text-slate-300">
                      <span>Jusqu’à {v.passengers} pass.</span>
                      <span>•</span>
                      <span>{v.luggage} bagages</span>
                    </div>
                    <ul className="mt-5 space-y-2 text-sm text-slate-300">
                      {v.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-white">À partir de {v.minFare} €</span>
                    <a
                      href={SITE_CONFIG.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5E6B3] hover:underline"
                    >
                      Réserver
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#05080F] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/logo-gmh-vtc.png"
                  alt="GMH VTC"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-xl object-cover ring-1 ring-white/15"
                />
                <span className="font-display text-lg font-extrabold text-white">
                  GMH <span className="text-[#D4AF37]">VTC</span>
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Service de chauffeur privé à Rennes et en Bretagne. Une entité dédiée de{' '}
                <a
                  href={SITE_CONFIG.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E5C158] hover:underline"
                >
                  {SITE_CONFIG.parentBrand}
                  <ExternalLink className="h-3 w-3" />
                </a>
                .
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <a href={`tel:${SITE_CONFIG.phoneHref}`} className="hover:text-white">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{SITE_CONFIG.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Trajets populaires
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                {SEO_PAGES.map((p) => (
                  <li key={p.slug}>
                    <a href={p.path} className="hover:text-[#F5E6B3]">
                      {p.navLabel}
                    </a>
                  </li>
                ))}
                <li className="pt-1">
                  <a
                    href={SITE_CONFIG.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#F5E6B3] hover:underline"
                  >
                    Réserver &amp; payer
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} GMH VTC — Tous droits réservés.</p>
            <p>gmhvtc.fr • Rennes, France</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
