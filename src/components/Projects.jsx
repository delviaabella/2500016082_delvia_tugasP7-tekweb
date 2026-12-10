import { useEffect, useRef, useState } from "react";

// Data proyek (di luar fungsi komponen)
const projects = [
  {
    id: 1,
    judul: "Halaman Menu Kantin",
    deskripsi:
      "Halaman menu kantin responsif yang dibuat dengan Flexbox, Grid, dan media query untuk tugas Teknologi Web.",
    tech: ["HTML", "CSS", "Flexbox", "Grid"],
    link: "#",
  },
  {
    id: 2,
    judul: "ERD Sistem Informasi Laboratorium Praktikum",
    deskripsi:
      "Rancangan basis data 8-9 tabel untuk mengelola jadwal, asisten, dan peserta praktikum, dibuat di draw.io.",
    tech: ["ERD", "Basis Data", "draw.io"],
    link: "https://delviaabella.github.io/tugas-praktikum-6-tekweb/",
  },
  {
    id: 3,
    judul: "Analisis Kebutuhan Sistem CampusLost",
    deskripsi:
      "Dokumen analisis kebutuhan dan presentasi untuk sistem pelaporan barang hilang di lingkungan kampus.",
    tech: ["Analisis Kebutuhan", "Dokumentasi", "Presentasi"],
    link: "#",
  },
];

const nomor = (id) => String(id).padStart(2, "0");

function Projects() {
  // Proyek yang sedang dibuka di pop-up (null = pop-up tertutup)
  const [pilihan, setPilihan] = useState(null);
  const dialogRef = useRef(null);

  // Buka <dialog> bawaan browser setiap kali ada proyek yang dipilih
  useEffect(() => {
    if (pilihan && !dialogRef.current.open) dialogRef.current.showModal();
  }, [pilihan]);

  const tutup = () => dialogRef.current.close();

  return (
    <section id="proyek" aria-labelledby="judul-proyek" className="mx-auto max-w-5xl scroll-mt-8 px-4 pb-24 pt-24 sm:px-6">
      <div aria-hidden="true" className="relative left-1/2 mb-10 h-px w-[calc(100%+1rem)] max-w-[65rem] -translate-x-1/2 bg-[#0a6ed3]" />
      <div className="mb-8">
        <p className="label text-[#001d3f]">Portofolio</p>
        <h2 id="judul-proyek" className="mt-2 text-3xl font-bold tracking-tight text-moss sm:text-4xl">
          Proyek <span className="font-special font-normal italic">Saya</span>
        </h2>
        <p className="mt-4 inline-flex rounded-full border border-[#dceaff] bg-[#eaf2ff] px-4 py-2 text-sm font-medium text-moss">
          {projects.length} proyek
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, index) => {
          const kartuBiru = p.id === 1 || p.id === 3;
          const kartuNavy = p.id === 2;
          const teksTerang = kartuBiru || kartuNavy;
          const warnaKartu = kartuBiru
            ? "bg-gradient-to-br from-[#1b6ec7] to-[#4699df] text-white"
            : kartuNavy
              ? "bg-[#04356a] text-white"
              : "project-card-background text-moss";

          return (
            <article
              key={p.id}
              style={{ "--jeda": `${index * 80}ms` }}
              className={`kartu-interaktif muncul flex h-full flex-col overflow-hidden border-4 border-[#04356a] shadow-sm hover:border-[#04356a] ${warnaKartu}`}
            >
              <div className={`flex min-h-40 flex-col items-start justify-between gap-4 border-b bg-transparent p-5 ${
                teksTerang ? "border-white/30 text-white" : "border-[#04356a] text-moss"
              }`}>
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dceaff] font-display text-base font-black tabular-nums text-moss">
                  {nomor(p.id)}
                </span>
                <ul className="flex flex-wrap gap-1.5 rounded-xl bg-[#dceaff] p-2">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-md bg-[#c5dcff] px-2 py-0.5 text-xs font-semibold text-moss">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className={`break-words font-special text-xl font-normal italic leading-snug ${
                  teksTerang ? "text-white" : "text-moss"
                }`}>{p.judul}</h3>
                <p className={`mt-2 flex-1 text-sm leading-relaxed ${
                  teksTerang ? "text-white" : "text-moss"
                }`}>{p.deskripsi}</p>

                <div className={`mt-5 border-t pt-4 ${teksTerang ? "border-white/30" : "border-[#dceaff]"}`}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setPilihan(p)}
                    className={`inline-flex min-h-6 cursor-pointer items-center gap-1 rounded text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      teksTerang
                        ? "text-white hover:text-white/80 focus-visible:ring-white"
                        : "text-[#001d3f] hover:text-moss focus-visible:ring-[#001d3f]"
                    }`}
                  >
                    Lihat Detail
                    <span className="sr-only">{p.judul}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pop-up detail proyek: Esc, kunci fokus, dan kembali fokus ditangani browser */}
      <dialog
        ref={dialogRef}
        aria-labelledby="judul-dialog"
        onClose={() => setPilihan(null)}
        onClick={(e) => e.target === e.currentTarget && tutup()}
        className="popup m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-egg p-0 shadow-2xl backdrop:bg-moss/50 backdrop:backdrop-blur-sm"
      >
        {pilihan && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-moss font-display text-sm font-bold text-egg">
                {nomor(pilihan.id)}
              </span>
              <button
                type="button"
                onClick={tutup}
                aria-label="Tutup detail proyek"
                className="-m-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-moss transition-colors duration-200 hover:bg-butter/50 hover:text-barn-red focus:outline-none focus-visible:ring-2 focus-visible:ring-moss"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <h3 id="judul-dialog" className="mt-5 font-special text-2xl font-normal italic leading-snug tracking-tight text-moss">
              {pilihan.judul}
            </h3>
            <p className="mt-3 leading-relaxed text-moss">{pilihan.deskripsi}</p>

            <p className="mt-6 text-sm font-semibold text-moss">Teknologi & alat</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {pilihan.tech.map((t) => (
                <li key={t} className="rounded-full bg-ginger/25 px-3 py-1 text-sm font-medium text-moss">
                  {t}
                </li>
              ))}
            </ul>

            {/* Tautan proyek: ternary antara link aktif dan "Segera hadir" */}
            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-ginger/50 pt-5">
              <button
                type="button"
                onClick={tutup}
                className="h-11 cursor-pointer rounded-full border border-ginger px-5 text-sm font-semibold text-moss transition-colors duration-200 hover:border-barn-red focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2"
              >
                Tutup
              </button>
              {pilihan.link ? (
                <a
                  href={pilihan.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-barn-red px-5 text-sm font-semibold text-egg transition-colors duration-200 hover:bg-moss focus:outline-none focus-visible:ring-2 focus-visible:ring-barn-red focus-visible:ring-offset-2"
                >
                  Buka Proyek
                  <span className="sr-only">(tab baru)</span>
                </a>
              ) : (
                <span className="inline-flex h-11 items-center rounded-full bg-butter px-5 text-sm font-medium text-[#001d3f]">
                  Segera hadir
                </span>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default Projects;
