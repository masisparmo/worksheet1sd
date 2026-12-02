import { CONTACT_INFO, EXTERNAL_LINKS } from '../data/content';
import { MociLogo } from './MociLogo';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-10 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <MociLogo className="h-9 w-9" />
          <div>
            <p className="font-display text-base font-extrabold text-white">
              Seri {CONTACT_INFO.brandName} — Kelas 1 SD
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Disusun oleh{' '}
              <strong className="font-semibold text-slate-200">
                {CONTACT_INFO.author}
              </strong>{' '}
              · 20 Bab · 374 Hal · Kurikulum Merdeka · 16 pt Eco-Print A4 · ©
              2026
            </p>
          </div>
        </div>

        <nav
          aria-label="Tautan resmi dan kontak"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium"
        >
          <a
            href={EXTERNAL_LINKS.mociPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            MociPDF Web App
          </a>
          <a
            href={EXTERNAL_LINKS.fullLynk}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Lynk.id
          </a>
          <a
            href={EXTERNAL_LINKS.googlePlayBooks}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Google Play Books
          </a>
          <a
            href={EXTERNAL_LINKS.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className="tabular-nums transition hover:text-white"
          >
            WA: {CONTACT_INFO.whatsappDisplay}
          </a>
          <a
            href={EXTERNAL_LINKS.email}
            className="transition hover:text-white"
          >
            {CONTACT_INFO.emailDisplay}
          </a>
        </nav>
      </div>
    </footer>
  );
}
