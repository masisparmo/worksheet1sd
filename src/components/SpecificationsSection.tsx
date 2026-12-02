import { CONTACT_INFO, EXTERNAL_LINKS, SPEC_ROWS } from '../data/content';

export function SpecificationsSection() {
  return (
    <section
      id="ringkasan-spesifikasi"
      className="border-t border-slate-200/80 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <article className="rounded-3xl border border-brand-200 bg-brand-50/40 p-6 sm:p-8">
          <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
            Ringkasan Cepat Produk
          </p>
          <h2 className="text-balance mt-1.5 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
            Apa itu Seri Worksheet &amp; LKPD Belajar Bersama Moci Kelas 1 SD?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            <strong>Seri Belajar Bersama Moci Kelas 1 SD</strong> (disusun
            oleh <strong>{CONTACT_INFO.author}</strong>) adalah bundel lembar
            kerja (worksheet/LKPD) sebanyak <strong>374 halaman</strong> (20 bab
            lengkap Semester 1 &amp; 2) berformat{' '}
            <strong>PDF A4 Eco-Print</strong> dengan{' '}
            <strong>huruf besar 16 pt</strong> yang disusun selaras buku resmi{' '}
            <strong>Kemendikbudristek (2022/2023) &amp; BPIP (2023)</strong>{' '}
            untuk 3 mata pelajaran inti:{' '}
            <strong>Matematika (8 Bab · 117 halaman)</strong>,{' '}
            <strong>Bahasa Indonesia (8 Bab · 133 halaman)</strong>, dan{' '}
            <strong>Pendidikan Pancasila (4 Bab · 76 halaman)</strong>, ditambah{' '}
            <strong>37 halaman Kunci Jawaban 16 pt tersinkron</strong> serta{' '}
            <strong>Bonus Sertifikat Bintang Kelas 1 SD</strong>. Paket ini
            dapat dicetak hemat tinta atau dikerjakan langsung tanpa printer
            melalui aplikasi web gratis <strong>MociPDF</strong> (
            <a
              href={EXTERNAL_LINKS.mociPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
            >
              mocipdf.isparmo.com
            </a>
            ).
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs tabular-nums sm:text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Aspek Spesifikasi
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Edisi Gratis (62 Hal)
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Paket Lengkap 3-in-1 (374 Hal)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {SPEC_ROWS.map((row) => (
                  <tr key={row.aspect}>
                    <th
                      scope="row"
                      className="bg-slate-50 px-4 py-3 font-semibold text-slate-900"
                    >
                      {row.aspect}
                    </th>
                    <td className="px-4 py-3">{row.freeEdition}</td>
                    <td className="px-4 py-3 font-semibold text-brand-800">
                      {row.fullBundle}
                    </td>
                  </tr>
                ))}
                <tr>
                  <th
                    scope="row"
                    className="bg-slate-50 px-4 py-3 font-semibold text-slate-900"
                  >
                    Tautan Resmi
                  </th>
                  <td className="px-4 py-3">
                    <a
                      href={EXTERNAL_LINKS.freeLynk}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
                    >
                      Unduh Gratis di Lynk.id
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={EXTERNAL_LINKS.fullLynk}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
                    >
                      Lynk.id
                    </a>{' '}
                    ·{' '}
                    <a
                      href={EXTERNAL_LINKS.googlePlayBooks}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
                    >
                      Google Play Books
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </section>
  );
}
