import { Gift, PenTool, ShoppingBag } from 'lucide-react';
import {
  ASSET_IMAGES,
  CONTACT_INFO,
  EXTERNAL_LINKS,
  HERO_STATS,
} from '../data/content';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 via-warm-50 to-warm-50 pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-wider text-brand-800 uppercase">
            Kurikulum Merdeka · 20 Bab (374 Hal) · Huruf Besar 16 pt
          </p>

          <h1 className="text-balance mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Latihan Soal Kelas 1 SD yang Bikin Anak{' '}
            <span className="text-brand-700">Betah Belajar</span>, Tanpa Ribet
            &amp; Tanpa Boros Tinta
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Paket Lengkap 3-in-1{' '}
            <strong className="font-semibold text-slate-800">
              Matematika, Bahasa Indonesia, dan Pendidikan Pancasila
            </strong>{' '}
            (374 halaman · 20 bab lengkap untuk 2 semester + Kunci Jawaban 16 pt
            &amp; Sertifikat Bintang) yang disusun mengacu buku resmi{' '}
            <strong className="font-semibold text-slate-800">
              Kemendikbudristek (2022/2023) &amp; BPIP (2023)
            </strong>
            , dilengkapi web app gratis{' '}
            <strong className="font-semibold text-slate-800">MociPDF</strong>{' '}
            untuk dicoret langsung di tablet atau laptop.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={EXTERNAL_LINKS.freeLynk}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-warm-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-600 focus-visible:ring-offset-2"
            >
              <Gift className="h-4 w-4" aria-hidden="true" />
              Unduh Edisi Gratis 62 Halaman
            </a>
            <a
              href={EXTERNAL_LINKS.fullLynk}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Beli Paket Lengkap (Lynk.id)
            </a>
            <a
              href={EXTERNAL_LINKS.mociPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-brand-600 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              <PenTool
                className="h-4 w-4 text-brand-700"
                aria-hidden="true"
              />
              Buka MociPDF
            </a>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.value}
                className="rounded-xl border border-slate-200/80 bg-white p-3.5"
              >
                <dt className="font-display text-lg font-extrabold tracking-tight text-brand-700 tabular-nums">
                  {stat.value}
                </dt>
                <dd className="mt-0.5 text-xs text-slate-600">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-200/50 via-amber-100/50 to-transparent blur-2xl"
            />
            <div className="relative rounded-2xl border border-slate-200 bg-white p-4 book-shadow">
              <div className="flex items-center justify-between pb-3 text-xs">
                <span className="font-bold tracking-wide text-brand-800 uppercase tabular-nums">
                  Edisi Lengkap 3-in-1 · 20 Bab
                </span>
                <span className="font-semibold text-slate-500">
                  Karya {CONTACT_INFO.author}
                </span>
              </div>
              <SafeImage
                src={ASSET_IMAGES.coverFull}
                alt="Sampul Paket Lengkap Worksheet dan LKPD Kelas 1 SD 3-in-1 Belajar Bersama Moci Edisi Revisi 374 Halaman"
                fallbackLabel="Sampul Edisi Lengkap 3-in-1 (374 Hal)"
                loading="eager"
                className="h-auto w-full max-w-full rounded-xl border border-slate-100 object-cover"
              />
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-slate-700">
                  Matematika · B. Indonesia · Pancasila
                </span>
                <span className="font-bold text-brand-700 tabular-nums">
                  374 Hal · 16 pt
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
