import {
  CalendarCheck,
  ShieldCheck,
  CreditCard,
  Clock,
  ExternalLink,
  Phone,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function BookingSection() {
  return (
    <section id="reservation" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-gold relative overflow-hidden rounded-3xl p-8 sm:p-12 text-center shadow-2xl shadow-black/40">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F5E6B3]">
            <Sparkles className="h-3.5 w-3.5" />
            Réservation &amp; paiement sécurisé
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Réservez votre chauffeur sur{' '}
            <span className="gold-gradient-text">gmhmotors.fr/vtc</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Pour centraliser votre suivi client, vos estimations tarifaires et le paiement en ligne
            en toute sécurité, toutes les réservations sont effectuées directement sur notre
            plateforme officielle <strong>GMH Motors VTC</strong>.
          </p>

          <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <CalendarCheck className="h-5 w-5 text-[#D4AF37]" />
              <p className="mt-2.5 text-sm font-semibold text-white">Réservation immédiate</p>
              <p className="mt-1 text-xs text-slate-400">
                Choisissez votre trajet, date et heure en quelques clics.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <CreditCard className="h-5 w-5 text-[#D4AF37]" />
              <p className="mt-2.5 text-sm font-semibold text-white">Paiement en ligne sécurisé</p>
              <p className="mt-1 text-xs text-slate-400">
                Réglez votre course sereinement avec confirmation rapide.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <ShieldCheck className="h-5 w-5 text-[#D4AF37]" />
              <p className="mt-2.5 text-sm font-semibold text-white">Service officiel GMH</p>
              <p className="mt-1 text-xs text-slate-400">
                Même équipe, même flotte et suivi 7j/7 sur Rennes &amp; Bretagne.
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-4 text-sm font-bold text-[#0B1120] shadow-lg shadow-[#D4AF37]/25 transition-all hover:bg-[#E5C158]"
            >
              Réserver &amp; payer sur gmhmotors.fr/vtc
              <ExternalLink className="h-4 w-4" />
            </a>

            <a
              href={`tel:${SITE_CONFIG.phoneHref}`}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Tarif clair avant validation
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
              Disponible 7j/7 sur réservation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
