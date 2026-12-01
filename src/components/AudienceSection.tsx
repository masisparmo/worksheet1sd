import { useState } from 'react';
import { Clock, Eye, Layers, Monitor, Printer, Tablet } from 'lucide-react';
import { ROLE_BENEFITS } from '../data/content';
import type { AudienceRole, BenefitIconName } from '../types/worksheet';

const ICON_MAP: Record<BenefitIconName, typeof Eye> = {
  eye: Eye,
  tablet: Tablet,
  clock: Clock,
  printer: Printer,
  layers: Layers,
  monitor: Monitor,
};

const ROLE_TABS: Array<{ id: AudienceRole; label: string }> = [
  { id: 'ortu', label: 'Untuk Orang Tua' },
  { id: 'guru', label: 'Untuk Guru Kelas 1 SD' },
];

export function AudienceSection() {
  const [activeRole, setActiveRole] = useState<AudienceRole>('ortu');
  const benefits = ROLE_BENEFITS[activeRole];

  return (
    <section id="keunggulan" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
            Dirancang Khusus Untuk Dua Peran
          </p>
          <h2 className="text-balance mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Mengapa Orang Tua &amp; Guru SD Memilih Seri Moci?
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Pilih peran Anda di bawah untuk melihat bagaimana paket ini membantu
            rutinitas belajar harian.
          </p>

          <div
            role="tablist"
            aria-label="Pilih target pembaca"
            className="mt-6 inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1.5"
          >
            {ROLE_TABS.map((tab) => {
              const isSelected = activeRole === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`role-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`role-panel-${tab.id}`}
                  onClick={() => setActiveRole(tab.id)}
                  className={
                    isSelected
                      ? 'rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-brand-800 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600'
                      : 'rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`role-panel-${activeRole}`}
          role="tabpanel"
          aria-labelledby={`role-tab-${activeRole}`}
          className="mt-10 grid gap-5 md:grid-cols-3"
        >
          {benefits.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon];
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-xs font-bold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
