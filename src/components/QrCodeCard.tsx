import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { ExternalLink, QrCode, Smartphone, Globe, Clock, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG, type MobileAppConfig } from '../config/site';

interface QrCodeCardProps {
  app: MobileAppConfig;
}

export function QrCodeCard({ app }: QrCodeCardProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const targetUrl = app.isLive ? app.url : app.previewUrl;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(targetUrl, {
      width: 240,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0B1120',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [targetUrl]);

  const Icon = app.id === 'android' ? Smartphone : Globe;

  return (
    <div className="glass-panel-gold relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1">
      {/* Top badges */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
            <Icon className="h-3.5 w-3.5 text-[#D4AF37]" />
            {app.badge}
          </span>

          {app.isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Disponible
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/15 px-3 py-1 text-xs font-semibold text-[#F5E6B3]">
              <Clock className="h-3.5 w-3.5" />
              Bientôt disponible
            </span>
          )}
        </div>

        <h3 className="text-2xl font-bold text-white">{app.title}</h3>
        <p className="mt-1 text-sm font-medium text-[#E5C158]">{app.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{app.description}</p>

        {/* QR Code display */}
        <div className="my-6 flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
          <div className="relative shrink-0 rounded-xl bg-white p-2 shadow-lg shadow-black/40">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code ${app.title} GMH VTC`}
                width={128}
                height={128}
                className={`h-28 w-28 sm:h-32 sm:w-32 rounded-lg transition-opacity ${
                  app.isLive ? 'opacity-100' : 'opacity-80'
                }`}
              />
            ) : (
              <div className="flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                <QrCode className="h-10 w-10" />
              </div>
            )}
            {!app.isLive && (
              <div className="absolute inset-x-2 bottom-2 rounded-md bg-[#0B1120]/90 px-2 py-0.5 text-center text-[10px] font-semibold uppercase tracking-wider text-[#F5E6B3]">
                Aperçu QR
              </div>
            )}
          </div>

          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">
              {app.isLive
                ? 'Scannez pour accéder immédiatement'
                : 'QR code prêt pour le lancement'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {app.isLive
                ? 'Ouvrez l’appareil photo de votre téléphone et pointez-le vers ce code.'
                : 'Dès la mise en ligne, ce QR code pointera automatiquement vers l’application. En attendant, il ouvre cette page.'}
            </p>
          </div>
        </div>

        {/* Highlights */}
        <ul className="space-y-2.5 text-sm text-slate-300">
          {app.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <div className="mt-7">
        {app.isLive ? (
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3.5 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#E5C158]"
          >
            {app.ctaLabelLive}
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <a
            href={SITE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-3.5 text-sm font-semibold text-[#F5E6B3] transition-colors hover:bg-[#D4AF37]/20"
          >
            {app.ctaLabelSoon} — Réserver sur gmhmotors.fr/vtc
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}
