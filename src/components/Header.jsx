import fotoProfil from "../assets/foto-profil-transparan.png";

// Data profil (di luar fungsi komponen)
const profil = {
  nama: "Delvia Thianica Bella",
  tagline:
    "Mahasiswa Sistem Informasi yang suka merancang sistem dan membangun tampilan web",
  prodi: "Sistem Informasi",
  kampus: "Universitas Ahmad Dahlan",
  semester: 3,
  nim: "2500016082",
  tersedia: true,
};

const info = [profil.prodi, `Semester ${profil.semester}`, profil.kampus, `NIM ${profil.nim}`];

function Header() {
  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <header
      onPointerMove={handlePointerMove}
      className="header-palette relative overflow-hidden border-b border-[#0654e8]/50"
    >
      <div aria-hidden="true" className="latar-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="header-pointer pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 pb-16 pt-16 text-center sm:px-6 sm:pb-20 sm:pt-24">
        {/* Badge status: teks dan warna berubah lewat ternary */}
        <span
          style={{ "--jeda": "80ms" }}
          className={`muncul mt-8 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${
            profil.tersedia
              ? "border-[#0654e8]/50 bg-white text-[#001d3f]"
              : "border-[#0654e8]/50 bg-white text-[#001d3f]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${profil.tersedia ? "denyut bg-[#0a6ed3]" : "bg-[#0a6ed3]/50"}`}
          />
          {profil.tersedia ? "Terbuka untuk kolaborasi" : "Sedang fokus belajar"}
        </span>

        <h1
          style={{ "--jeda": "160ms" }}
          className="muncul mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl"
        >
          Halo, saya <span className="font-special font-normal italic text-white">{profil.nama}</span>
        </h1>
        <img
          style={{ "--jeda": "220ms" }}
          src={fotoProfil}
          alt={`Foto profil ${profil.nama}`}
          className="muncul foto-outline mt-6 h-64 w-64 object-contain sm:mt-8 sm:h-80 sm:w-80"
        />
        <p
          style={{ "--jeda": "240ms" }}
          className="muncul mt-5 max-w-xl text-lg leading-relaxed text-white"
        >
          {profil.tagline}
        </p>

        {/* Tombol aksi: lompat ke section di bawah */}
        <div style={{ "--jeda": "320ms" }} className="muncul mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#proyek"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0a6ed3] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0654e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a6ed3] focus-visible:ring-offset-2"
          >
            Lihat Proyek
          </a>
          <a
            href="#tentang"
            className="inline-flex h-11 items-center rounded-full border border-[#0a6ed3]/60 bg-white/10 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-[#0a6ed3]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a6ed3] focus-visible:ring-offset-2"
          >
            Tentang Saya
          </a>
        </div>

        {/* Info singkat */}
        <ul
          style={{ "--jeda": "400ms" }}
          className="muncul mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white"
        >
          {info.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0a6ed3]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Header;