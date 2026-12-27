import { Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { QrCodeCard } from './QrCodeCard';

export function AppsSection() {
  return (
    <section
      id="applications"
      className="relative border-y border-white/5 bg-gradient-to-b from-[#0B1120] to-[#070B14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F5E6B3]">
            <Smartphone className="h-3.5 w-3.5" />
            Applications Mobiles
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Bientôt dans votre poche, <span className="gold-gradient-text">partout avec vous</span>
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Scannez le QR code correspondant à votre appareil pour télécharger l’application Android
            ou ouvrir directement la Web App sur iPhone et tous les autres écrans.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {SITE_CONFIG.apps.map((app) => (
            <QrCodeCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </section>
  );
}
