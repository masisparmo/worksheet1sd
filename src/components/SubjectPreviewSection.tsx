import { useState } from 'react';
import { CheckCircle2, ZoomIn } from 'lucide-react';
import { SUBJECT_ORDER, SUBJECT_PREVIEWS } from '../data/content';
import type { SubjectDetail, SubjectKey } from '../types/worksheet';
import { SafeImage } from './SafeImage';

interface SubjectPreviewSectionProps {
  onZoomPreview: (subject: SubjectDetail) => void;
}

export function SubjectPreviewSection({
  onZoomPreview,
}: SubjectPreviewSectionProps) {
  const [activeSubject, setActiveSubject] = useState<SubjectKey>('mtk');
  const current = SUBJECT_PREVIEWS[activeSubject];

  return (
    <section
      id="intip-isi"
      className="border-y border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
              Intip Halaman Asli
            </p>
            <h2 className="text-balance mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Lihat Sendiri Ukuran Huruf 16 pt &amp; Tata Letak Bersihnya
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pilih mata pelajaran"
            className="flex flex-wrap gap-2"
          >
            {SUBJECT_ORDER.map((key) => {
              const subj = SUBJECT_PREVIEWS[key];
              const isSelected = activeSubject === key;
              return (
                <button
                  key={key}
                  id={`subject-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`subject-panel-${key}`}
                  onClick={() => setActiveSubject(key)}
                  className={
                    isSelected
                      ? 'rounded-xl bg-brand-700 px-4 py-2 text-xs font-bold text-white shadow-sm transition tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 sm:text-sm'
                      : 'rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition tabular-nums hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 sm:text-sm'
                  }
                >
                  {subj.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`subject-panel-${current.key}`}
          role="tabpanel"
          aria-labelledby={`subject-tab-${current.key}`}
          className="mt-8 grid items-start gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <SafeImage
                key={current.imageSrc}
                src={current.imageSrc}
                alt={current.imageAlt}
                fallbackLabel={`Contoh Halaman ${current.badge}`}
                className="mx-auto max-h-[520px] w-auto max-w-full rounded-xl border border-slate-200 bg-white shadow-sm"
              />
              <button
                type="button"
                onClick={() => onZoomPreview(current)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
                Perbesar Halaman Ini untuk Cek Keterbacaan
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-warm-50 p-6 sm:p-8">
              <p className="text-xs font-bold tracking-wider text-brand-800 uppercase tabular-nums">
                {current.badge}
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {current.desc}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {current.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-slate-200/80 pt-4">
                <p className="text-xs font-bold tracking-wider text-slate-500 uppercase tabular-nums">
                  Daftar Bab Lengkap ({current.chaptersCount})
                </p>
                <ol className="mt-2.5 grid gap-x-4 gap-y-1.5 text-xs text-slate-700 tabular-nums sm:grid-cols-2">
                  {current.chapters.map((chapter) => (
                    <li key={chapter} className="leading-snug">
                      {chapter}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 rounded-xl border border-brand-200 bg-brand-50/70 p-4 text-xs leading-relaxed text-brand-900">
                <strong>Catatan Eco-Print A4:</strong> Semua halaman memakai
                huruf seragam 16 pt tanpa header atas yang mengganggu fokus,
                latar putih bersih, dan ilustrasi orisinal ramah cetak sehingga
                hemat tinta.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
