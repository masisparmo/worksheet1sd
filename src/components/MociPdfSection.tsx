import { Check, Copy, ExternalLink, RotateCcw, Trash2 } from 'lucide-react';
import {
  EXTERNAL_LINKS,
  MOCIPDF_FEATURES,
  PEN_COLORS,
} from '../data/content';
import { useScratchpad } from '../hooks/useScratchpad';

interface MociPdfSectionProps {
  onCopyMociLink: () => void;
  onNotify: (message: string) => void;
}

export function MociPdfSection({
  onCopyMociLink,
  onNotify,
}: MociPdfSectionProps) {
  const {
    canvasRef,
    strokeColor,
    setStrokeColor,
    strokeCount,
    undo,
    clear,
    pointerHandlers,
  } = useScratchpad({ initialColor: PEN_COLORS[0].hex, strokeWidth: 4 });

  const handleUndo = () => {
    if (undo()) {
      onNotify('Coretan terakhir dibatalkan.');
    }
  };

  const handleClear = () => {
    clear();
    onNotify('Coretan mini dibersihkan.');
  };

  return (
    <section id="mocipdf" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 p-6 text-white shadow-xl sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
                Pembeda #1 · Tanpa Printer · Tanpa Instal Aplikasi
              </p>

              <h2 className="text-balance mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Tidak Punya Printer? Coret Langsung di{' '}
                <span className="text-amber-300">MociPDF</span>!
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-brand-100 sm:text-base">
                Cukup buka <strong>mocipdf.isparmo.com</strong> dari browser HP,
                tablet, atau laptop. Anak bisa menarik garis, melingkari
                jawaban, mengetik teks, memperbesar halaman dengan cubit (
                <em>pinch-to-zoom</em>), lalu menyimpan hasilnya sebagai PDF
                atau mencetak kapan saja.
              </p>

              <ul className="mt-5 space-y-2 text-sm text-brand-50">
                {MOCIPDF_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={EXTERNAL_LINKS.mociPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-900 shadow-sm transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Buka mocipdf.isparmo.com
                </a>
                <button
                  type="button"
                  onClick={onCopyMociLink}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Salin Link MociPDF
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-brand-700 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">
                      Simulasi Mini
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      Coba coret jawaban di bawah!
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {PEN_COLORS.map((color) => {
                      const isActive = strokeColor === color.hex;
                      return (
                        <button
                          key={color.hex}
                          type="button"
                          onClick={() => setStrokeColor(color.hex)}
                          aria-label={color.label}
                          aria-pressed={isActive}
                          className={`h-6 w-6 rounded-full ${color.swatchClass} transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                            isActive ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                          }`}
                        />
                      );
                    })}

                    <button
                      type="button"
                      onClick={handleUndo}
                      disabled={strokeCount === 0}
                      aria-label="Urungkan coretan terakhir"
                      title="Urungkan coretan terakhir"
                      className="ml-1 inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Urung</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleClear}
                      disabled={strokeCount === 0}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Hapus
                    </button>
                  </div>
                </div>

                <div className="canvas-grid relative mt-3 min-h-60 overflow-hidden rounded-xl border border-slate-200 bg-warm-50">
                  <div className="pointer-events-none flex min-h-60 select-none flex-col items-center justify-center px-4 py-8 text-center">
                    <p className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                      Contoh Soal Mini · Matematika Kelas 1
                    </p>
                    <p className="mt-4 font-display text-base font-extrabold text-slate-800 tabular-nums sm:text-lg">
                      Lingkari hasil dari 4 + 3 ={' '}
                      <span className="mx-2 inline-block rounded-lg border border-slate-300 bg-white px-3.5 py-1">
                        6
                      </span>
                      <span className="mx-2 inline-block rounded-lg border border-slate-300 bg-white px-3.5 py-1">
                        7
                      </span>
                      <span className="mx-2 inline-block rounded-lg border border-slate-300 bg-white px-3.5 py-1">
                        8
                      </span>
                    </p>
                  </div>
                  <canvas
                    ref={canvasRef}
                    aria-label="Area simulasi coret soal matematika"
                    className="cursor-pencil absolute inset-0 z-10 block h-full w-full touch-none"
                    {...pointerHandlers}
                  />
                </div>

                <p className="mt-2 text-center text-[11px] text-slate-500">
                  Gunakan jari atau mouse di kotak di atas. Untuk membuka file
                  PDF penuh, gunakan <strong>mocipdf.isparmo.com</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
