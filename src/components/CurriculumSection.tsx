import { BookMarked, CalendarDays, CheckCircle2 } from 'lucide-react';
import {
  CURRICULUM_BOOK_MAPPINGS,
  CURRICULUM_PILLARS,
  YEARLY_SCHEDULE,
} from '../data/content';

export function CurriculumSection() {
  return (
    <section
      id="kurikulum"
      className="border-t border-slate-200/80 bg-brand-50/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
            Selaras Kurikulum Merdeka · Fase A · 20 Bab Lengkap
          </p>
          <h2 className="text-balance mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Disusun Mengacu pada Buku Siswa Resmi Diknas (Kemendikbudristek
            &amp; BPIP)
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Bukan sekadar kumpulan soal acak. Setiap bab mengikuti Alur Tujuan
            Pembelajaran (ATP) dan mencantumkan rujukan halaman langsung ke buku
            teks resmi Kurikulum Merdeka Kelas 1 SD, sehingga latihan di rumah
            langsung nyambung dengan pelajaran di sekolah.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          {/* Left column: Why official Diknas alignment matters + 1-year study schedule */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-brand-800">
                <BookMarked className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  Mengapa Keselarasan Buku Diknas Penting?
                </h3>
              </div>

              <ol className="mt-6 space-y-5">
                {CURRICULUM_PILLARS.map((pillar) => (
                  <li
                    key={pillar.number}
                    className="flex items-start gap-3.5 border-t border-slate-100 pt-5 first:border-t-0 first:pt-0"
                  >
                    <span className="font-display text-sm font-extrabold text-brand-700 tabular-nums">
                      {pillar.number}.
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-extrabold text-slate-900">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {pillar.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-brand-200 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-2 text-brand-800">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  Saran Jadwal Belajar 1 Tahun Ajaran
                </h3>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Cukup 1–2 halaman per hari (10–15 menit), terbagi rapi untuk
                Semester 1 dan Semester 2:
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {YEARLY_SCHEDULE.map((item) => (
                  <div
                    key={item.semester}
                    className="rounded-xl border border-slate-200/80 bg-warm-50 p-3.5"
                  >
                    <p className="font-display text-xs font-extrabold text-brand-800 uppercase">
                      {item.semester}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      {item.period}
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-700 tabular-nums">
                      {item.plan.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Per-subject mapping to official Kemendikbudristek & BPIP books */}
          <div className="space-y-4 lg:col-span-7">
            {CURRICULUM_BOOK_MAPPINGS.map((item) => (
              <article
                key={item.subject}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
                    {item.subject}
                  </h3>
                  <span className="text-xs font-bold tracking-wide text-brand-700 uppercase tabular-nums">
                    {item.pages}
                  </span>
                </div>

                <p className="mt-2 flex items-start gap-2 text-xs font-semibold text-brand-800 sm:text-sm">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <span>{item.officialReference}</span>
                </p>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.scope}
                </p>

                <ol className="mt-3.5 grid gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-600 tabular-nums sm:grid-cols-2">
                  {item.chapters.map((chapter) => (
                    <li key={chapter} className="leading-snug">
                      {chapter}
                    </li>
                  ))}
                </ol>
              </article>
            ))}

            <p className="px-1 text-xs leading-relaxed text-slate-500">
              Catatan: Seri Belajar Bersama Moci merupakan lembar kerja
              pendamping belajar mandiri yang disusun mengacu pada Kurikulum
              Merdeka Fase A serta buku teks resmi Kemendikbudristek (2022/2023)
              dan BPIP (2023), dilengkapi 37 halaman Kunci Jawaban teks besar 16
              pt dan Bonus Sertifikat Bintang Kelas 1 SD.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
