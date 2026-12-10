import { useState } from 'react'
import './Latihan.css'

const batasLulus = 60

function Latihan() {
  const mataKuliah = 'Teknologi Web'
  const sks = 3
  const nilaiUTS = 85
  const nilaiUAS = 90
  const rataRata = (nilaiUTS + nilaiUAS) / 2
  const lulus = rataRata >= batasLulus
  const [sectionsOpen, setSectionsOpen] = useState({
    expression: true,
    conditional: true,
    list: true,
  })

  const toggleSection = (section) => {
    setSectionsOpen((current) => ({ ...current, [section]: !current[section] }))
  }

  const mahasiswa = [
    { id: 1, nama: 'Delvia Thianica Bella', nilai: 88 },
    { id: 2, nama: 'Fatma Ranisha', nilai: 75 },
    { id: 3, nama: 'Nazkiya Arbika Syifa', nilai: 92 },
    { id: 4, nama: 'Deren Aurora Meka', nilai: 58 },
    { id: 5, nama: 'Danendra Putra Rajabi', nilai: 80 },
  ]
  const peringkatMahasiswa = new Map(
    [...mahasiswa]
      .sort((a, b) => b.nilai - a.nilai)
      .map((mhs, index) => [mhs.id, index + 1]),
  )

  return (
    <main className="latihan">
      <article className="lt-sheet">
        <header className="lt-head">
          <div className="lt-stickers" aria-hidden="true">
            <span className="lt-sticker lt-sticker-yellow">Belajar itu seru</span>
            <span className="lt-sticker lt-sticker-pink">Teknologi Web</span>
          </div>
          <h1>Latihan JSX</h1>
          <p>Lembar hasil belajar untuk mata kuliah Teknologi Web.</p>
        </header>

        <section className="lt-block" aria-labelledby="lt-expression-title">
          <h2 id="lt-expression-title">
            <button
              type="button"
              className="lt-section-toggle"
              aria-expanded={sectionsOpen.expression}
              aria-controls="lt-expression-content"
              onClick={() => toggleSection('expression')}
            >
              <span className="lt-section-number">1.</span>
              <span>Expression</span>
              <span className="lt-toggle-indicator" aria-hidden="true">
                {sectionsOpen.expression ? '−' : '+'}
              </span>
            </button>
          </h2>
          <div
            id="lt-expression-content"
            className="lt-section-content"
            hidden={!sectionsOpen.expression}
          >
            <p className="lt-course">
              Mata kuliah: <strong>{mataKuliah}</strong> · {sks} SKS
            </p>

            <dl className="lt-scores">
              <div>
                <dt>Nilai UTS</dt>
                <dd>{nilaiUTS}</dd>
              </div>
              <div>
                <dt>Nilai UAS</dt>
                <dd>{nilaiUAS}</dd>
              </div>
              <div className="lt-scores-avg">
                <dt>Rata-rata</dt>
                <dd>{rataRata.toFixed(1)}</dd>
                <span className="lt-score-sticker" aria-hidden="true">
                  Nilai keren!
                </span>
              </div>
            </dl>

            <div className="lt-gauge">
              <div
                className="lt-gauge-track"
                role="progressbar"
                aria-label="Nilai rata-rata"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={rataRata}
              >
                <div className="lt-gauge-fill" style={{ width: `${rataRata}%` }} />
                <div
                  className="lt-gauge-pass"
                  style={{ left: `${batasLulus}%` }}
                  aria-hidden="true"
                >
                  <span>Batas lulus {batasLulus}</span>
                </div>
              </div>
              <div className="lt-gauge-scale" aria-hidden="true">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>
          </div>
        </section>

        <section className="lt-block" aria-labelledby="lt-status-title">
          <h2 id="lt-status-title">
            <button
              type="button"
              className="lt-section-toggle"
              aria-expanded={sectionsOpen.conditional}
              aria-controls="lt-conditional-content"
              onClick={() => toggleSection('conditional')}
            >
              <span className="lt-section-number">2.</span>
              <span>Conditional Rendering</span>
              <span className="lt-toggle-indicator" aria-hidden="true">
                {sectionsOpen.conditional ? '−' : '+'}
              </span>
            </button>
          </h2>
          <div
            id="lt-conditional-content"
            className="lt-section-content"
            hidden={!sectionsOpen.conditional}
          >
            <div className={`lt-verdict ${lulus ? 'lt-verdict-pass' : 'lt-verdict-fail'}`}>
              <div className="lt-verdict-copy">
                <span className="lt-verdict-label">
                  {lulus ? 'HASIL MEMUASKAN' : 'PERLU DITINGKATKAN'}
                </span>
                <p className={`lt-status ${lulus ? 'lt-status-pass' : 'lt-status-fail'}`}>
                  Status: {lulus ? 'LULUS' : 'TIDAK LULUS'}
                </p>
                <p className="lt-verdict-detail">
                  Nilai rata-rata {rataRata.toFixed(1)}{' '}
                  {lulus ? 'memenuhi' : 'belum memenuhi'} batas lulus {batasLulus}.
                </p>
                {rataRata >= 85 && (
                  <p className="lt-congrats">
                    <strong>Selamat! Anda mendapat nilai A.</strong>
                  </p>
                )}
              </div>
              <div
                className={`lt-stamp ${lulus ? 'lt-stamp-pass' : 'lt-stamp-fail'}`}
                aria-label={`Status kelulusan: ${lulus ? 'lulus' : 'tidak lulus'}`}
              >
                {lulus ? 'LULUS' : 'TIDAK LULUS'}
              </div>
            </div>
          </div>
        </section>

        <section className="lt-block" aria-labelledby="lt-list-title">
          <h2 id="lt-list-title">
            <button
              type="button"
              className="lt-section-toggle"
              aria-expanded={sectionsOpen.list}
              aria-controls="lt-list-content"
              onClick={() => toggleSection('list')}
            >
              <span className="lt-section-number">3.</span>
              <span>List Rendering</span>
              <span className="lt-toggle-indicator" aria-hidden="true">
                {sectionsOpen.list ? '−' : '+'}
              </span>
            </button>
          </h2>
          <div id="lt-list-content" className="lt-section-content" hidden={!sectionsOpen.list}>
            <div className="lt-list-banner">
              <span className="lt-list-label">Papan peringkat</span>
              <span className="lt-count-sticker">{mahasiswa.length} mahasiswa</span>
            </div>
            <p className="lt-hint">
              Garis putus-putus menandai batas kelulusan nilai {batasLulus}.
            </p>
            <div className="lt-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">Mahasiswa</th>
                    <th scope="col">Nilai</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mahasiswa.map((mhs) => {
                    const mahasiswaLulus = mhs.nilai >= batasLulus
                    const peringkat = peringkatMahasiswa.get(mhs.id)
                    const rankClass =
                      peringkat <= 3 ? `lt-rank-${peringkat}` : 'lt-rank-default'
                    const rankRowClass =
                      peringkat <= 3 ? `lt-row-rank-${peringkat}` : ''
                    const rankLabel = `#${peringkat}`

                    return (
                      <tr
                        key={mhs.id}
                        className={`${mahasiswaLulus ? '' : 'lt-row-fail'} ${rankRowClass}`}
                      >
                        <td>
                          <span
                            className={`lt-rank-badge ${rankClass}`}
                            aria-label={`Peringkat ${peringkat}`}
                          >
                            {rankLabel}
                          </span>
                        </td>
                        <td>
                          <div className="lt-student">
                            <span className={`lt-avatar ${rankClass}`} aria-hidden="true">
                              {mhs.nama.charAt(0)}
                            </span>
                            <span className="lt-student-info">
                              <span className="lt-name">{mhs.nama}</span>
                              <span className="lt-student-note">
                                {mahasiswaLulus ? 'Melewati batas lulus' : 'Perlu semangat lagi'}
                              </span>
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="lt-score">
                            <span className="lt-score-num">{mhs.nilai}</span>
                            <div
                              className="lt-track"
                              role="progressbar"
                              aria-label={`Nilai ${mhs.nama}`}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-valuenow={mhs.nilai}
                            >
                              <span
                                className={`lt-fill ${
                                  mahasiswaLulus
                                    ? `lt-fill-pass lt-fill-rank-${peringkat}`
                                    : 'lt-fill-fail'
                                }`}
                                style={{ width: `${mhs.nilai}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`lt-tag ${mahasiswaLulus ? 'lt-tag-pass' : 'lt-tag-fail'}`}>
                            {mahasiswaLulus ? 'Lulus' : 'Tidak lulus'}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </article>
    </main>
  )
}

export default Latihan
