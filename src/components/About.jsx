import { useState } from "react";

// Data bio dan keahlian (di luar fungsi komponen)
const bio =
  "Saya mahasiswa Sistem Informasi semester 3 di Universitas Ahmad Dahlan. Saya tertarik pada pengembangan web, analisis kebutuhan sistem, dan perancangan basis data. Saya terbiasa mengerjakan tugas kelompok, mulai dari menyusun dokumen kebutuhan sistem sampai membuat ERD dan halaman web sederhana. Saat ini saya sedang belajar React untuk membangun antarmuka yang lebih interaktif.";

const skills = [
  { id: 1, nama: "HTML & CSS", level: 80 },
  { id: 2, nama: "JavaScript", level: 60 },
  { id: 3, nama: "React (dasar)", level: 45 },
  { id: 4, nama: "Perancangan Basis Data (ERD)", level: 70 },
  { id: 5, nama: "Analisis Kebutuhan Sistem", level: 65 },
  { id: 6, nama: "Kerja Tim & Presentasi", level: 75 },
];

// Level >= 70 dianggap "Mahir"
const BATAS_MAHIR = 70;

const warnaTileSkill = "bg-gradient-to-br from-[#1b6ec7] to-[#4699df]";

const filterList = [
  { id: "semua", label: "Semua" },
  { id: "mahir", label: "Mahir" },
  { id: "belajar", label: "Sedang dipelajari" },
];

function About() {
  const [filter, setFilter] = useState("semua");

  const skillTampil = skills.filter((s) => {
    if (filter === "mahir") return s.level >= BATAS_MAHIR;
    if (filter === "belajar") return s.level < BATAS_MAHIR;
    return true;
  });

  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="mx-auto max-w-5xl scroll-mt-8 px-4 pt-20 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <p className="label text-barn-red">Profil</p>
        <h2 id="judul-tentang" className="mt-2 text-3xl font-bold tracking-tight text-moss sm:text-4xl">
          Tentang <span className="font-special font-normal italic">Saya</span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        {/* Kolom kiri: bio */}
        <article className="relative overflow-hidden rounded-3xl border border-butter/50 bg-moss p-6 shadow-sm sm:p-8">
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-butter/20 blur-2xl" />
          <p className="relative text-justify text-base leading-relaxed text-egg">{bio}</p>
        </article>

        {/* Kolom kanan: filter dan daftar skills */}
        <div className="rounded-3xl bg-[#04356a]/90 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-white">
              Keahlian <span className="text-white/80">({skillTampil.length})</span>
            </h3>
            <div role="group" aria-label="Filter keahlian" className="flex gap-1 rounded-full bg-white/25 p-1">
              {filterList.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`h-8 cursor-pointer rounded-full px-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    filter === f.id ? "bg-egg text-moss shadow-sm" : "text-white hover:text-white/80"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillTampil.map((skill, index) => {
              const mahir = skill.level >= BATAS_MAHIR;
              return (
                <li
                  key={skill.id}
                  style={{ "--jeda": `${index * 60}ms` }}
                  className={`kartu-interaktif muncul relative overflow-hidden border-white/20 p-4 text-white hover:border-white/55 hover:shadow-moss/15 ${warnaTileSkill}`}
                >
                  <div className="flex min-h-[4.5rem] items-start justify-between gap-3">
                    <p className="relative font-medium leading-snug text-white">{skill.nama}</p>
                    <span className="relative shrink-0 font-display text-sm font-semibold tabular-nums text-white">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Bar progres: lebar lewat inline style karena nilainya dinamis */}
                  <div
                    role="progressbar"
                    aria-label={`Penguasaan ${skill.nama}`}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/30"
                  >
                    <div
                      className="isi-bar h-full rounded-full bg-[#a9d8ff]"
                      style={{ width: `${skill.level}%`, "--jeda": `${200 + index * 60}ms` }}
                    />
                  </div>

                  {mahir && (
                    <span className="relative mt-3 inline-block rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold text-white">
                      Mahir
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
