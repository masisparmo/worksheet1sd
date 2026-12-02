import {
  BookOpen,
  CheckCircle2,
  Download,
  ShoppingBag,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  EXTERNAL_LINKS,
  FREE_PACKAGE_POINTS,
  FULL_PACKAGE_POINTS,
} from '../data/content';
import { SafeImage } from './SafeImage';

export function PackagesSection() {
  return (
    <section
      id="paket"
      className="border-t border-slate-200/80 bg-brand-50/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
            Mulai Tanpa Risiko
          </p>
          <h2 className="text-balance mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Coba Dulu Edisi Gratisnya, atau Langsung Ambil Paket Lengkap
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Pilih jalur yang paling nyaman untuk Anda. Semua file berformat PDF
            A4 siap cetak dan siap dibuka di MociPDF.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Free Edition Card */}
          <article className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-amber-800 uppercase tabular-nums">
                    Edisi Gratis · Bab 1 Utuh + Kunci
                  </p>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                    Edisi Gratis 3-in-1 (62 Halaman)
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Berisi Bab 1 utuh + Kunci Jawaban 16 pt untuk 3 mapel —
                    cocok menguji kualitas edisi baru sebelum membeli.
                  </p>
                </div>
                <SafeImage
                  src={ASSET_IMAGES.coverFree}
                  alt="Sampul Edisi Gratis 62 Halaman Worksheet Moci Kelas 1 SD"
                  fallbackLabel="Sampul 62 Hal"
                  className="hidden h-28 w-20 shrink-0 rounded-lg border border-slate-200 object-cover shadow-sm sm:block"
                />
              </div>

              <div className="mt-5 border-y border-slate-100 py-4">
                <p className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                  Rp0{' '}
                  <span className="font-sans text-sm font-medium text-slate-500">
                    / Gratis
                  </span>
                </p>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {FREE_PACKAGE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={EXTERNAL_LINKS.freeLynk}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Unduh Gratis 62 Halaman di Lynk.id
              </a>
            </div>
          </article>

          {/* Full Edition Card */}
          <article className="relative flex flex-col justify-between rounded-3xl border-2 border-brand-600 bg-white p-6 shadow-md sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-brand-800 uppercase tabular-nums">
                    Paket Lengkap 3-in-1 · 20 Bab (Sem. 1 &amp; 2)
                  </p>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                    Mega-Bundel 374 Halaman (20 Bab + Kunci Jawaban)
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Solusi latihan tuntas 1 tahun ajaran penuh untuk rumah
                    maupun kelas, plus Sertifikat Bintang Kelas 1 SD.
                  </p>
                </div>
                <SafeImage
                  src={ASSET_IMAGES.coverFull}
                  alt="Sampul Paket Lengkap 374 Halaman Worksheet Moci Kelas 1 SD Edisi Revisi"
                  fallbackLabel="Sampul 374 Hal"
                  className="hidden h-28 w-20 shrink-0 rounded-lg border border-slate-200 object-cover shadow-sm sm:block"
                />
              </div>

              <div className="mt-5 border-y border-slate-100 py-4">
                <p className="text-sm font-semibold text-brand-700">
                  Akses Instan PDF A4 · Sekali Beli Pakai Selamanya
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Cek harga promo terbaru langsung di etalase resmi di bawah
                  ini.
                </p>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {FULL_PACKAGE_POINTS.map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>
                      {item.lead ? <strong>{item.lead} </strong> : null}
                      {item.text}
                      {item.emphasis ? (
                        <>
                          {' '}
                          <strong>{item.emphasis}</strong>
                        </>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href={EXTERNAL_LINKS.fullLynk}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Beli via Lynk.id (QRIS / E-Wallet / Transfer)
              </a>
              <a
                href={EXTERNAL_LINKS.googlePlayBooks}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-brand-600 bg-brand-50 px-5 py-3 text-sm font-bold text-brand-800 transition hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Beli via Google Play Books
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
