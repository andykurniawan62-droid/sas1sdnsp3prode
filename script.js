/* ============================================================================
   SAS SEMESTER 1 SDN SP 3 PRODE - TAHUN PELAJARAN 2026/2027
   Wali Kelas IV: Andy Kurniawan, S.Pd.SD & Defi Arianti, S.Pd
   SDN SP 3 Prode, Kecamatan Plampang, Kabupaten Sumbawa
   ============================================================================ */

const STORAGE_KEY = 'sas_sdn_sp3_prode_2026_v1';

/* ----------------------------------------------------------------------------
   GENERATOR VISUAL OTOMATIS (SVG & ILUSTRASI TERSTRUKTUR UNTUK SOAL BERGAMBAR)
   ---------------------------------------------------------------------------- */
const VISUALS = {
  mtk_piktogram_buku: `
    <div style="overflow-x:auto">
      <table class="interactive-table" style="max-width:480px;margin:0 auto;background:#fff">
        <thead>
          <tr><th>Hari</th><th>Penjualan Buku (★ = 2 buku)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Senin</strong></td><td style="font-size:1.35rem;color:#f59e0b">★ ★ ★</td></tr>
          <tr><td><strong>Selasa</strong></td><td style="font-size:1.35rem;color:#f59e0b">★ ★ ★ ★ ★ ★</td></tr>
          <tr><td><strong>Rabu</strong></td><td style="font-size:1.35rem;color:#f59e0b">★ ★ ★ ★</td></tr>
        </tbody>
      </table>
    </div>
    <div class="visual-caption">Gambar: Piktogram Penjualan Buku di Koperasi Sekolah (Keterangan: ★ = 2 buku)</div>
  `,
  mtk_komposisi_bangun: `
    <svg viewBox="0 0 320 200" width="280" height="175" style="max-width:100%">
      <polygon points="35,95 155,95 155,15" fill="#0ea5e9" stroke="#0f172a" stroke-width="3"/>
      <polygon points="165,95 285,95 165,15" fill="#22c55e" stroke="#0f172a" stroke-width="3"/>
      <rect x="105" y="98" width="110" height="90" fill="#facc15" stroke="#0f172a" stroke-width="3"/>
    </svg>
    <div class="visual-caption">Gambar: Susunan 2 Segitiga Siku-Siku (Biru & Hijau) dan 1 Persegi (Kuning)</div>
  `,
  mtk_dekomposisi_bangun: `
    <svg viewBox="0 0 420 165" width="380" height="150" style="max-width:100%">
      <polygon points="30,130 135,130 135,25" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>
      <text x="15" y="22" font-size="12" font-weight="bold" fill="#0f172a">Segitiga Siku-Siku 1</text>
      <text x="45" y="148" font-size="11" fill="#0f172a">Sisi Alas = 4cm</text>
      <rect x="148" y="25" width="105" height="105" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>
      <text x="172" y="18" font-size="12" font-weight="bold" fill="#0f172a">Sisi Persegi</text>
      <text x="196" y="42" font-size="12" font-weight="bold">S</text>
      <text x="196" y="148" font-size="12" font-weight="bold">S</text>
      <polygon points="266,130 371,130 266,25" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>
      <text x="275" y="22" font-size="12" font-weight="bold" fill="#0f172a">Segitiga Siku-Siku 2</text>
      <text x="280" y="148" font-size="11" fill="#0f172a">Sisi Alas = 4cm</text>
    </svg>
    <div class="visual-caption">Gambar: Uraian Bangun Persegi dan Dua Segitiga Siku-Siku (Sisi Alas = 4 cm, Sisi Tegak = 4 cm)</div>
  `,
  mtk_piktogram_panen: `
    <div style="overflow-x:auto">
      <table class="interactive-table" style="max-width:480px;margin:0 auto;background:#fff">
        <thead>
          <tr><th>Tanaman</th><th>Hasil Panen Kebun Sekolah (★ = 2 buah)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Cabai</strong></td><td style="font-size:1.35rem;color:#ef4444">★ ★ ★</td></tr>
          <tr><td><strong>Tomat</strong></td><td style="font-size:1.35rem;color:#ef4444">★ ★ ★ ★ ★</td></tr>
          <tr><td><strong>Terong</strong></td><td style="font-size:1.35rem;color:#7e22ce">★ ★ ★ ★</td></tr>
        </tbody>
      </table>
    </div>
    <div class="visual-caption">Gambar: Piktogram Hasil Panen Kebun Sekolah (Keterangan: ★ = 2 buah)</div>
  `,
  bing_chair: `
    <svg viewBox="0 0 180 180" width="140" height="140">
      <rect x="52" y="22" width="76" height="24" rx="4" fill="#d97706" stroke="#78350f" stroke-width="3"/>
      <rect x="52" y="22" width="12" height="72" fill="#b45309" stroke="#78350f" stroke-width="3"/>
      <rect x="116" y="22" width="12" height="72" fill="#b45309" stroke="#78350f" stroke-width="3"/>
      <polygon points="44,94 136,94 146,112 34,112" fill="#f59e0b" stroke="#78350f" stroke-width="3"/>
      <rect x="42" y="112" width="12" height="52" fill="#b45309" stroke="#78350f" stroke-width="3"/>
      <rect x="126" y="112" width="12" height="52" fill="#b45309" stroke="#78350f" stroke-width="3"/>
    </svg>
    <div class="visual-caption">Picture: A wooden chair in the classroom (Kursi kayu)</div>
  `,
  bing_apple: `
    <svg viewBox="0 0 160 160" width="130" height="130">
      <path d="M80 44 C62 32, 32 45, 36 84 C40 120, 66 138, 80 132 C94 138, 120 120, 124 84 C128 45, 98 32, 80 44 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>
      <path d="M80 44 Q82 24 92 18" stroke="#78350f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="98" cy="26" rx="14" ry="7" transform="rotate(-20 98 26)" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
    </svg>
    <div class="visual-caption">Picture: A red apple (Sebuah apel berwarna merah)</div>
  `,
  bing_classroom: `
    <svg viewBox="0 0 420 180" width="380" height="165" style="max-width:100%">
      <rect x="5" y="5" width="410" height="170" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>
      <rect x="115" y="18" width="190" height="75" rx="4" fill="#14532d" stroke="#78350f" stroke-width="5"/>
      <text x="172" y="58" fill="#ffffff" font-size="13" font-weight="bold">BLACKBOARD</text>
      <circle cx="48" cy="34" r="18" fill="#fff" stroke="#dc2626" stroke-width="3"/>
      <line x1="48" y1="34" x2="48" y2="22" stroke="#0f172a" stroke-width="2"/>
      <line x1="48" y1="34" x2="57" y2="34" stroke="#0f172a" stroke-width="2"/>
      <rect x="18" y="88" width="76" height="72" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <rect x="24" y="96" width="10" height="22" fill="#ef4444"/>
      <rect x="36" y="96" width="10" height="22" fill="#3b82f6"/>
      <rect x="48" y="96" width="10" height="22" fill="#eab308"/>
      <text x="28" y="145" fill="#fff" font-size="10" font-weight="bold">BOOKS</text>
      <rect x="155" y="112" width="110" height="14" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <rect x="175" y="126" width="70" height="36" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
      <text x="182" y="148" fill="#fff" font-size="11" font-weight="bold">CHAIR</text>
    </svg>
    <div class="visual-caption">Picture: Classroom Scene (Blackboard, Chairs, Desks, Books, Bag, Clock)</div>
  `,
  bing_numbers_colors: `
    <div style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;padding:6px">
      <div style="background:#fff;padding:10px 14px;border-radius:10px;border:1px solid #cbd5e1">
        <div style="font-size:1.6rem">🍎 🍎 🍎</div>
        <small><strong>3 Red Apples</strong></small>
      </div>
      <div style="background:#fff;padding:10px 14px;border-radius:10px;border:1px solid #cbd5e1">
        <div style="font-size:1.6rem">🍌 🍌</div>
        <small><strong>2 Yellow Bananas</strong></small>
      </div>
      <div style="background:#fff;padding:10px 14px;border-radius:10px;border:1px solid #cbd5e1">
        <div style="font-size:1.6rem">🍃 🍃 🍃 🍃</div>
        <small><strong>4 Green Leaves</strong></small>
      </div>
    </div>
    <div class="visual-caption">Picture: Three red apples, Two yellow bananas, Four green leaves</div>
  `,
  bing_bag: `
    <svg viewBox="0 0 160 170" width="130" height="140">
      <path d="M56 36 C56 18, 104 18, 104 36" fill="none" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round"/>
      <rect x="38" y="36" width="84" height="114" rx="22" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>
      <rect x="52" y="92" width="56" height="44" rx="10" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>
      <rect x="64" y="54" width="32" height="16" rx="4" fill="#60a5fa"/>
    </svg>
    <div class="visual-caption">Picture: A blue school bag (Tas sekolah berwarna biru)</div>
  `,
  bing_family: `
    <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;padding:8px">
      <div style="background:#fff;padding:10px 14px;border-radius:12px;border:1.5px solid #93c5fd">
        <div style="font-size:2rem">👩</div><strong>Mother</strong>
      </div>
      <div style="background:#fff;padding:10px 14px;border-radius:12px;border:1.5px solid #93c5fd">
        <div style="font-size:2rem">👧</div><strong>Daughter</strong>
      </div>
      <div style="background:#fff;padding:10px 14px;border-radius:12px;border:1.5px solid #93c5fd">
        <div style="font-size:2rem">👦</div><strong>Son</strong>
      </div>
      <div style="background:#fff;padding:10px 14px;border-radius:12px;border:1.5px solid #93c5fd">
        <div style="font-size:2rem">👨</div><strong>Father</strong>
      </div>
    </div>
    <div class="visual-caption">Picture: Happy Family (Mother, Daughter, Son, Father)</div>
  `,
  bing_daily_activities: `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;padding:6px">
      <div style="background:#fff;padding:10px;border-radius:12px;border:1.5px solid #7dd3fc">
        <div style="font-size:1.8rem">🛏️☀️</div><strong>1. Wake up</strong>
      </div>
      <div style="background:#fff;padding:10px;border-radius:12px;border:1.5px solid #7dd3fc">
        <div style="font-size:1.8rem">🪥😁</div><strong>2. Brush teeth</strong>
      </div>
      <div style="background:#fff;padding:10px;border-radius:12px;border:1.5px solid #7dd3fc">
        <div style="font-size:1.8rem">🥣🍞</div><strong>3. Have breakfast</strong>
      </div>
      <div style="background:#fff;padding:10px;border-radius:12px;border:1.5px solid #7dd3fc">
        <div style="font-size:1.8rem">🎒🏫</div><strong>4. Go to school</strong>
      </div>
    </div>
    <div class="visual-caption">Picture Sequence: 1. Wake up → 2. Brush teeth → 3. Have breakfast → 4. Go to school</div>
  `,
  pancasila_denah_plampang: `
    <svg viewBox="0 0 640 330" width="100%" style="max-width:620px;background:#eff6ff;border-radius:12px;border:2px solid #1d4ed8">
      <text x="320" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e3a8a">WILAYAH KECAMATAN PLAMPANG (Kabupaten Sumbawa – NKRI)</text>
      <rect x="14" y="36" width="396" height="282" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="2.5"/>
      <text x="212" y="56" text-anchor="middle" font-size="13" font-weight="bold" fill="#854d0e">DESA SP 3 PRODE</text>
      <rect x="24" y="64" width="376" height="114" rx="8" fill="#ffedd5" stroke="#f97316" stroke-width="2"/>
      <text x="212" y="81" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#9a3412">RW 01 (Dusun Mawar)</text>
      <rect x="34" y="88" width="174" height="80" rx="6" fill="#fff" stroke="#fb923c" stroke-width="1.5"/>
      <text x="121" y="104" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">RT 01</text>
      <text x="121" y="128" text-anchor="middle" font-size="11" fill="#0f172a">🏠 Rumah Edo</text>
      <text x="121" y="150" text-anchor="middle" font-size="11" fill="#0f172a">🏡 Rumah Siti</text>
      <rect x="216" y="88" width="174" height="80" rx="6" fill="#fff" stroke="#fb923c" stroke-width="1.5"/>
      <text x="303" y="104" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">RT 02</text>
      <text x="303" y="128" text-anchor="middle" font-size="11" fill="#0f172a">🏠 Rumah Made</text>
      <text x="303" y="150" text-anchor="middle" font-size="11" fill="#0f172a">🛖 Pos Kamling</text>
      <rect x="24" y="188" width="376" height="120" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="212" y="205" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0369a1">RW 02 (Dusun Melati)</text>
      <rect x="34" y="212" width="174" height="86" rx="6" fill="#fff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="121" y="228" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">RT 03</text>
      <text x="121" y="252" text-anchor="middle" font-size="11" fill="#0f172a">🏛️ Balai Desa</text>
      <text x="121" y="276" text-anchor="middle" font-size="11" fill="#0f172a">🏫 SDN SP 3 Prode</text>
      <rect x="216" y="212" width="174" height="86" rx="6" fill="#fff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="303" y="228" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">RT 04</text>
      <text x="303" y="252" text-anchor="middle" font-size="11" fill="#0f172a">⚽ Lapangan</text>
      <text x="303" y="276" text-anchor="middle" font-size="11" fill="#0f172a">🏠 Rumah Lani</text>
      <rect x="422" y="36" width="204" height="282" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
      <text x="524" y="56" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">DESA SEPAKAT</text>
      <text x="524" y="96" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f172a">🏢 Kantor Kecamatan</text>
      <text x="524" y="112" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f172a">Plampang</text>
      <text x="524" y="152" text-anchor="middle" font-size="11" fill="#0f172a">🏥 Puskesmas • 🏪 Pasar</text>
      <rect x="432" y="176" width="184" height="130" rx="8" fill="#fff" stroke="#86efac" stroke-width="1.5"/>
      <text x="442" y="196" font-size="10.5" font-weight="bold" fill="#1e3a8a">Urutan Wilayah (Besar → Kecil):</text>
      <text x="442" y="218" font-size="10.5" fill="#0f172a">1. Kecamatan Plampang</text>
      <text x="442" y="238" font-size="10.5" fill="#0f172a">2. Desa (SP 3 Prode / Sepakat)</text>
      <text x="442" y="258" font-size="10.5" fill="#0f172a">3. RW (Dusun Mawar / Melati)</text>
      <text x="442" y="278" font-size="10.5" fill="#0f172a">4. RT (RT 01, RT 02, RT 03, RT 04)</text>
    </svg>
    <div class="visual-caption">Gambar 1. Denah Lingkungan Tempat Tinggal Kecamatan Plampang</div>
  `,
  pancasila_grafik_suku: `
    <svg viewBox="0 0 520 230" width="100%" style="max-width:500px;background:#fff;border-radius:12px;border:1.5px solid #cbd5e1">
      <text x="260" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">Data Keberagaman Suku Bangsa Murid Kelas IV (Total 28 Murid)</text>
      <line x1="55" y1="185" x2="495" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="55" y1="35" x2="55" y2="185" stroke="#334155" stroke-width="2"/>
      <rect x="75" y="55" width="54" height="130" fill="#2563eb" rx="4"/>
      <text x="102" y="48" text-anchor="middle" font-size="11" font-weight="bold">10 anak</text>
      <text x="102" y="202" text-anchor="middle" font-size="10.5" font-weight="bold">Sumbawa</text>
      <text x="102" y="215" text-anchor="middle" font-size="9.5">(Samawa)</text>
      <rect x="160" y="107" width="54" height="78" fill="#16a34a" rx="4"/>
      <text x="187" y="100" text-anchor="middle" font-size="11" font-weight="bold">6 anak</text>
      <text x="187" y="202" text-anchor="middle" font-size="10.5" font-weight="bold">Sasak</text>
      <rect x="245" y="120" width="54" height="65" fill="#f59e0b" rx="4"/>
      <text x="272" y="113" text-anchor="middle" font-size="11" font-weight="bold">5 anak</text>
      <text x="272" y="202" text-anchor="middle" font-size="10.5" font-weight="bold">Jawa</text>
      <rect x="330" y="133" width="54" height="52" fill="#9333ea" rx="4"/>
      <text x="357" y="126" text-anchor="middle" font-size="11" font-weight="bold">4 anak</text>
      <text x="357" y="202" text-anchor="middle" font-size="10.5" font-weight="bold">Bugis</text>
      <rect x="415" y="146" width="54" height="39" fill="#ef4444" rx="4"/>
      <text x="442" y="139" text-anchor="middle" font-size="11" font-weight="bold">3 anak</text>
      <text x="442" y="202" text-anchor="middle" font-size="10.5" font-weight="bold">Bali</text>
    </svg>
    <div class="visual-caption">Gambar 2. Grafik Keberagaman Suku Bangsa Murid Kelas IV SDN SP 3 Prode (Total 28 Murid)</div>
  `,
  pancasila_denah_dan_grafik: `
    <div style="display:grid;grid-template-columns:1fr;gap:12px">
      <div>
        <div style="background:#fff;border:1.5px solid #0284c7;border-radius:10px;padding:10px;font-size:0.88rem;text-align:left">
          <strong>Ringkasan Gambar 1 (Denah Kecamatan Plampang):</strong><br/>
          Kecamatan Plampang terdiri atas Desa SP 3 Prode (RW 01 Dusun Mawar: RT 01 & RT 02; RW 02 Dusun Melati: RT 03 Balai Desa & SDN SP 3 Prode, RT 04 Lapangan & Rumah Lani) dan Desa Sepakat (Kantor Kecamatan, Puskesmas, Pasar).
        </div>
      </div>
      <div>
        <div style="background:#fff;border:1.5px solid #16a34a;border-radius:10px;padding:10px;font-size:0.88rem;text-align:left">
          <strong>Ringkasan Gambar 2 (Grafik Keberagaman Suku Kelas IV - Total 28 Murid):</strong><br/>
          Sumbawa (Samawa): 10 anak • Sasak: 6 anak • Jawa: 5 anak • Bugis: 4 anak • Bali: 3 anak.
        </div>
      </div>
    </div>
    <div class="visual-caption">Gambar 1 (Denah Lingkungan Tempat Tinggal Kecamatan Plampang) &amp; Gambar 2 (Grafik Keberagaman Suku)</div>
  `,
  pancasila_papan_pengumuman: `
    <div style="background:#fff;border:2px solid #1e3a8a;border-radius:12px;padding:14px;text-align:left;max-width:600px;margin:0 auto">
      <div style="background:#1e3a8a;color:#fff;padding:8px 12px;border-radius:8px;font-weight:800;text-align:center;margin-bottom:10px">
        PAPAN PENGUMUMAN KERJA BAKTI &amp; PENTAS BUDAYA RT 01 / RW 01
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;font-size:0.88rem">
        <div style="background:#eff6ff;padding:10px;border-radius:8px;border:1px solid #93c5fd">
          <strong>📅 Jadwal Kegiatan Minggu Pagi:</strong>
          <ul style="padding-left:18px;margin-top:4px">
            <li><strong>Pukul 07.00 – 09.00:</strong> Membersihkan selokan &amp; jalan lingkungan RT 01.</li>
            <li><strong>Pukul 09.30 – 11.30:</strong> Latihan pentas seni &amp; kuliner daerah antarwarga.</li>
          </ul>
        </div>
        <div style="background:#fef2f2;padding:10px;border-radius:8px;border:1px solid #fca5a5">
          <strong>⚠️ Situasi yang Terjadi di Lapangan:</strong>
          <ol style="padding-left:18px;margin-top:4px">
            <li>Warga berasal dari suku Samawa, Sasak, Jawa, Bali, dan Flores dengan bahasa daerah berbeda.</li>
            <li>Sebagian warga beragama Kristen beribadah ke gereja pada pukul 07.30–09.30.</li>
            <li>Warga bingung menentukan bahasa pengantar rapat dan menu makanan bersama agar semua agama/suku bisa menikmatinya.</li>
          </ol>
        </div>
      </div>
      <div style="background:#f0fdf4;padding:8px 12px;border-radius:8px;border:1px solid #86efac;margin-top:10px;font-size:0.86rem">
        <strong>👦👧 Peran Murid Kelas IV (Edo, Siti, Made, dan Rina):</strong> Ketua RT mengajak anak-anak ikut membantu sesuai kemampuan serta menjaga kerukunan agar seluruh warga merasa dihargai identitas agama, budaya, dan bahasanya demi persatuan lingkungan RT 01 Desa SP 3 Prode.
      </div>
    </div>
    <div class="visual-caption">Gambar 3. Papan Pengumuman Kerja Bakti dan Pentas Budaya RT 01 / RW 01</div>
  `,
  mulok_dalam_loka: `
    <svg viewBox="0 0 420 180" width="380" height="165" style="max-width:100%">
      <rect x="0" y="0" width="420" height="180" rx="10" fill="#bae6fd"/>
      <rect x="0" y="135" width="420" height="45" fill="#4ade80"/>
      <rect x="95" y="105" width="230" height="35" fill="#78350f"/>
      <rect x="85" y="68" width="250" height="40" fill="#b45309" stroke="#451a03" stroke-width="2"/>
      <polygon points="70,68 165,24 260,68" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
      <polygon points="160,68 255,24 350,68" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
      <polygon points="180,140 205,105 235,105 255,140" fill="#d97706" stroke="#451a03" stroke-width="2"/>
    </svg>
    <div class="visual-caption">Gambar: Istana Dalam Loka – Rumah Adat Kesultanan Sumbawa (Tana Samawa)</div>
  `,
  mulok_berbagi_kelas: `
    <div style="background:#fff;border-radius:12px;padding:12px;border:1.5px solid #93c5fd;max-width:440px;margin:0 auto">
      <div style="font-size:2.2rem">👦🥪👧 &nbsp; 📚✏️🤝</div>
      <p style="font-size:0.9rem;margin-top:6px"><strong>Ilustrasi Kegiatan di Kelas:</strong> Anak-anak saling berbagi roti bekal makanan dan meminjamkan alat tulis serta belajar bersama teman.</p>
    </div>
    <div class="visual-caption">Gambar: Kegiatan anak-anak saling berbagi makanan dan alat tulis di kelas (Adat Saling Sakiki)</div>
  `,
  mulok_salim_orangtua: `
    <div style="background:#fff;border-radius:12px;padding:12px;border:1.5px solid #93c5fd;max-width:420px;margin:0 auto">
      <div style="font-size:2.4rem">🧒🤝👵</div>
      <p style="font-size:0.9rem;margin-top:6px"><strong>Ilustrasi Sopan Santun:</strong> Seorang anak mencium tangan (salim) dengan penuh hormat kepada nenek/orang tua.</p>
    </div>
    <div class="visual-caption">Gambar: Anak menghormati orang tua dengan mencium tangan (Adat Saling Satingi)</div>
  `,
  mulok_buang_sampah: `
    <div style="background:#fff;border-radius:12px;padding:12px;border:1.5px solid #86efac;max-width:440px;margin:0 auto">
      <div style="font-size:2.2rem">👧🗣️👦 🗑️♻️</div>
      <p style="font-size:0.9rem;margin-top:6px"><strong>Ilustrasi di Taman:</strong> Rina melihat temannya hendak membuang sampah sembarangan, lalu Rina mengingatkan dengan baik agar membuang sampah ke tempat sampah.</p>
    </div>
    <div class="visual-caption">Gambar: Rina mengingatkan temannya membuang sampah pada tempatnya (Adat Saling Satotang)</div>
  `
};

/* ----------------------------------------------------------------------------
   BANK SOAL LENGKAP & MATERI RINGKAS 7 MATA PELAJARAN (SESUAI LAMPIRAN ASLI)
   ---------------------------------------------------------------------------- */
const SUBJECTS = [
  {
    id: 'bi',
    name: 'Bahasa Indonesia',
    icon: '📖',
    source: 'SOAL BI FINIS (SDN SP 2 / SP 3 Prode)',
    description: 'Ide pokok paragraf, teks narasi, puisi peran ayah, percakapan, huruf kapital, jenis fobia, kalimat transitif/intransitif, dan pola kalimat SPOK.',
    materialHTML: `
      <h4>1. Menentukan Ide Pokok &amp; Informasi Teks Narasi</h4>
      <ul>
        <li><strong>Ide pokok</strong> adalah gagasan utama yang menjadi inti pembahasan dalam sebuah paragraf.</li>
        <li><strong>Kalimat pesan (amanat)</strong> berisi nasihat baik yang ingin disampaikan penulis kepada pembaca, misalnya tidak menyepelekan menuntut ilmu.</li>
      </ul>
      <h4>2. Penggunaan Huruf Kapital</h4>
      <ul>
        <li>Huruf kapital dipakai di awal kalimat dan huruf pertama <strong>nama orang</strong> (contoh: <em>Dina sedang tidur di kamar.</em>).</li>
      </ul>
      <h4>3. Mengenal Berbagai Jenis Fobia</h4>
      <ul>
        <li><strong>Astrafobia</strong>: takut berlebihan terhadap guntur dan kilat.</li>
        <li><strong>Arakhnofobia</strong>: takut berlebihan terhadap laba-laba.</li>
        <li><strong>Koulrofobia</strong>: takut berlebihan terhadap badut.</li>
        <li><strong>Ofidiofobia</strong>: takut berlebihan terhadap ular.</li>
        <li><strong>Akrofobia</strong>: takut berlebihan terhadap ketinggian.</li>
        <li><strong>Klaustrofobia</strong>: takut berada di ruang sempit atau tertutup.</li>
        <li><strong>Hidrofobia</strong>: takut berlebihan terhadap air.</li>
      </ul>
      <div class="material-highlight">
        <strong>4. Kalimat Transitif &amp; Pola Kalimat:</strong><br/>
        Kalimat yang memerlukan objek disebut <strong>kalimat transitif</strong>. Pola kalimat dasar terdiri atas Subjek (S) + Predikat (P) + Objek (O) + Keterangan (K). Contoh: <em>Sani (S) menyalakan (P) kipas angin (O) di kamar (K)</em> → berpola <strong>S-P-O-K</strong>.
      </div>
    `,
    questions: [
      {
        id: 'bi_1',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        passage: `Bacalah cerita di bawah ini!\n\nTak Muat Lagi\nLala baru saja pulang sekolah. Cuaca panas membuatnya buru-buru masuk rumah. Segelas air dingin, itulah yang diinginkannya. “Kakak pasti haus. Ini, minum dulu.” Kiki menyodorkan segelas air. Adiknya itu memang baik.\n“Waaaah, terima ka ....” Lala menghentikan ucapannya begitu melihat baju yang dipakai Kiki. Itu baju biru polkadot favoritnya! “Kenapa kamu memakai bajuku?” Lala bertanya dengan kesal. “Kata Ibu, baju ini untukku. Kakak kan sudah tidak pernah lagi memakainya,” jawab Kiki bingung.`,
        prompt: 'Ide pokok yang terdapat pada paragraf pertama adalah ….',
        options: [
          'Adiknya itu memang baik',
          'Lala baru saja pulang sekolah saat cuaca panas',
          'Cuaca panas membuatnya buru-buru masuk rumah',
          'Kiki menyodorkan segelas air'
        ],
        answer: 1,
        explanation: 'Paragraf pertama menceritakan peristiwa utama bahwa Lala baru saja pulang sekolah saat cuaca panas sehingga buru-buru masuk rumah.'
      },
      {
        id: 'bi_2',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        passage: `Bacalah teks narasi di bawah ini!\n\nSuka dan Tidak Suka\nArisan keluarga adalah hari yang ditunggu-tunggu Ardi. Para om dan tante datang bersama anak-anak mereka, Ardi bisa bermain dengan sepupu-sepupunya. Mereka bermain kartu milik Rio, karena hobinya suka mengoleksi kartu permainan. Mereka mulai menceritakan hobi masing-masing.\nLita suka membaca buku, buku cerita miliknya sudah puluhan. Bobi dengan malu-malu menunjukkan kaus kakinya warna-warni karena ia suka mengumpulkan kaus kaki dari kecil. Sedangkan Tara suka menggambar, ia selalu membawa krayon dan buku gambar kemana-mana.`,
        prompt: 'Dari cerita diatas, kegiatan apakah yang dilakukan oleh keluarga Ardi bersama Om dan tantenya?',
        options: [
          'Ardi bermain bersama sepupu-sepupunya di belakang rumah',
          'Lita berkunjung ke rumah Ardi bersama teman-temannya',
          'Ardi menceritakan hobi suka membaca kepada temannya',
          'Kegiatan arisan keluarga bersama om dan tantenya'
        ],
        answer: 3,
        explanation: 'Pada kalimat pertama disebutkan bahwa keluarga Ardi mengadakan kegiatan arisan keluarga bersama om dan tantenya.'
      },
      {
        id: 'bi_3',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        passage: `Bacalah teks narasi di bawah ini!\n\nAnak Bermalasan\n“Andi bangun sudah siang, nanti kamu terlambat.” Tanya ibunya. “Bu Andi masih capek, Andi bolos sehari, ya.” Andi memelas pada ibunya. “Jangan begitu, bayaran sekolahmu mahal, jangan menyepelekan menuntut ilmu” jawab ibu menyanggah. “Sehari saja bu, Andi tidur lagi.”\nMelihat kelakuan Andi ibunya geram hingga mengajak Andi melihat anak-anak yatim piatu di suatu panti asuhan. “Nah, sekarang kamu coba buka mata kamu, mereka ingin sekolah sepertimu. Namun, tidak ada orangtua yang akan membiayai mereka bersekolah.” Jelas ibunya, dengan kejadian itu, Andi tersadar dan mau berangkat ke sekolah walau terlambat.`,
        prompt: 'Pada teks narasi di atas yang termasuk kalimat pesan adalah....',
        options: [
          'Jangan menyepelekan menuntut ilmu',
          'Andi bersyukur masih memiliki orangtua',
          'Andi bangun sudah siang, nanti kamu terlambat.',
          'Jangan begitu, uang sekolahmu mahal'
        ],
        answer: 0,
        explanation: 'Kalimat pesan atau nasihat utama dalam bacaan tersebut adalah "Jangan menyepelekan menuntut ilmu".'
      },
      {
        id: 'bi_4',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        passage: `Bacalah puisi di bawah ini!\n\nBetapa besar jasamu\nTiada kenal lelah bekerja\nMembanting tulang demi keluarga\nDemi anak anak dan istrimu\nTerima kasih ayahku\nEngkau selalu membimbingku\nSemoga tuhan selalu melindungimu\nMenghantarkan langkah mu\nMenuju masa depan yang gemilang.`,
        prompt: 'Isi puisi di atas, menceritakan tentang peran seorang.....',
        options: ['ibu', 'anak-anak', 'ayah', 'nenek-nenek'],
        answer: 2,
        explanation: 'Bait kedua menyebutkan "Terima kasih ayahku", sehingga isi puisi menceritakan peran dan jasa seorang ayah.'
      },
      {
        id: 'bi_5',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        passage: `Lengkapilah kalimat percakapan di bawah ini!\n\nBeni : Udara sangat sejuk. Mari kita bermain bola di taman\nUdin : Maaf aku tidak bisa. Kakiku sedang sakit\nBeni : Oh maaf, aku tidak tahu. Mari kita bermain yang lain saja\nUdin : Ide yang bagus. Kamu teman yang baik\nBeni : Ayo, kita ajak teman-teman yang lain\nUdin : Ayo. Aku ….`,
        prompt: 'Kalimat yang tepat untuk melengkapi percakapan di atas adalah ….',
        options: [
          'Aku pulang dulu sebentar',
          'Aku sangat setuju',
          'Aku di ajak ayah pergi',
          'Aku takut nanti jatuh lagi'
        ],
        answer: 1,
        explanation: 'Udin menyetujui ajakan Beni untuk mengajak teman-teman lain, sehingga kalimat yang tepat adalah "Aku sangat setuju".'
      },
      {
        id: 'bi_6',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        passage: `Bacalah teks narasi di bawah ini:\n\nHari yang sudah kutunggu-tunggu akhirnya tiba. Aku dan keluargaku akan berlibur ke Pantai Saliper Ate. Pagi-pagi sekali aku sudah bangun untuk membantu ibu menyiapkan bekal makanan dan perlengkapan berenang. Sebelum berangkat, kami sarapan bersama agar perut tidak kosong di perjalanan. Tepat pukul 07.00 WITA, ayah mengemudikan mobil menuju lokasi wisata. Aku dan kakak duduk di bangku belakang dengan perasaan gembira.`,
        prompt: 'Kemanakah tujuan liburan keluarga dalam cerita tersebut?',
        options: ['Kebun binatang', 'Pantai Saliper Ate', 'Taman kota', 'Pegunungan'],
        answer: 1,
        explanation: 'Pada kalimat kedua dijelaskan secara jelas: "Aku dan keluargaku akan berlibur ke Pantai Saliper Ate."'
      },
      {
        id: 'bi_7',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        passage: `Perhatikan kalimat berikut:\n"dina sedang tidur di kamar."`,
        prompt: 'Kalimat di atas yang harus memakai huruf kapital di awal kata adalah ....',
        options: ['dina', 'sedang', 'tidur', 'di kamar'],
        answer: 0,
        explanation: 'Kata "dina" berada di awal kalimat sekaligus merupakan nama orang, sehingga wajib ditulis dengan huruf kapital menjadi "Dina".'
      },
      {
        id: 'bi_8',
        type: 'matching',
        solo: 'Multistructural',
        weight: 4,
        prompt: 'Pasangkanlah istilah fobia di sebelah kiri dengan arti kata yang tepat di sebelah kanan!',
        leftItems: ['Astrafobia', 'Arakhnofobia', 'Koulrofobia', 'Ofidiofobia'],
        rightOptions: [
          'Fobia terhadap guntur dan kilat',
          'Fobia terhadap laba-laba',
          'Fobia terhadap badut',
          'Fobia terhadap ular'
        ],
        answer: [0, 1, 2, 3],
        explanation: 'Astrafobia = takut guntur/kilat; Arakhnofobia = takut laba-laba; Koulrofobia = takut badut; Ofidiofobia = takut ular.'
      },
      {
        id: 'bi_9',
        type: 'tf',
        solo: 'Multistructural',
        weight: 3,
        passage: `Bacalah kembali kutipan paragraf kedua cerita 'Tak Muat Lagi' berikut!\n“Waaaah, terima ka ....” Lala menghentikan ucapannya begitu melihat baju yang dipakai Kiki. Itu baju biru polkadot favoritnya! “Kenapa kamu memakai bajuku?” Lala bertanya dengan kesal. “Kata Ibu, baju ini untukku. Kakak kan sudah tidak pernah lagi memakainya,” jawab Kiki bingung.`,
        prompt: 'Tentukan pernyataan yang Benar atau Salah berdasarkan isi paragraf kedua cerita di atas!',
        statements: [
          'Lala merasa kesal karena Kiki memakai baju biru polkadot kesukaannya.',
          'Kiki memakai baju Lala tanpa seizin ibu mereka.',
          'Lala menghentikan ucapannya setelah melihat baju yang dikenakan Kiki.'
        ],
        answer: [true, false, true],
        explanation: 'Pernyataan 1 Benar (Lala bertanya dengan kesal). Pernyataan 2 Salah karena Kiki sudah diberi izin oleh Ibu ("Kata Ibu, baju ini untukku"). Pernyataan 3 Benar.'
      },
      {
        id: 'bi_10',
        type: 'tf',
        solo: 'Multistructural',
        weight: 3,
        passage: `Bacalah paragraf di bawah ini!\nIndonesia memiliki banyak sekali budaya, khususnya seni tari. Tari-tarian tersebut menjadi ciri khas setiap daerah. Berikut ini dihimpun lima desa yang terkenal dengan keunikan tarian tradisional dan para penarinya.`,
        prompt: 'Berilah tanda Benar atau Salah berdasarkan isi paragraf di atas!',
        statements: [
          'Seni tari tradisional menjadi salah satu ciri khas budaya suatu daerah di Indonesia.',
          'Paragraf di atas membahas lima desa yang terkenal dengan kerajinan batiknya.',
          'Gagasan utama paragraf tersebut adalah kekayaan budaya Indonesia, khususnya seni tari.'
        ],
        answer: [true, false, true],
        explanation: 'Pernyataan 1 & 3 Benar sesuai bacaan. Pernyataan 2 Salah karena teks membahas keunikan tarian tradisional, bukan kerajinan batik.'
      },
      {
        id: 'bi_11',
        type: 'tf',
        solo: 'Relational',
        weight: 4,
        passage: `Bacalah teks narasi di bawah ini!\nPagi itu, Sinta bangun kesiangan karena semalam ia baru menyelesaikan pekerjaan rumahnya pukul 23.00 WITA. Saat mengintip jam weker, waktu sudah menunjukkan pukul 06.30 WITA. Sinta buru-buru mandi dan memakai seragam, lalu berangkat ke sekolah tanpa sempat sarapan. Ketika pelajaran berlangsung, perut Sinta terasa perih. Ia pun menyesal karena tidur terlalu larut malam.`,
        prompt: 'Tentukan kesimpulan yang tepat berdasarkan hubungan sebab-akibat pada cerita di atas dengan memilih Benar atau Salah!',
        statements: [
          'Sinta terlambat bangun pagi karena tidur terlalu larut malam.',
          'Perut Sinta terasa sakit akibat makanan yang ia beli di kantin sekolah.',
          'Sinta tidak sempat sarapan karena terburu-buru berangkat ke sekolah.',
          'Sinta setiap hari memiliki kebiasaan bangun kesiangan.'
        ],
        answer: [true, false, true, false],
        explanation: 'Sinta bangun kesiangan karena tidur pukul 23.00 (Benar) dan tidak sempat sarapan karena terburu-buru (Benar). Perutnya perih karena tidak sarapan, bukan jajan di kantin.'
      },
      {
        id: 'bi_12',
        type: 'short',
        solo: 'Unistructural',
        weight: 2,
        passage: `Perhatikan kalimat berikut!\n“Cuaca panas membuatnya buru-buru masuk rumah.”`,
        prompt: 'Berdasarkan ada tidaknya objek pada kalimat tersebut, kalimat di atas termasuk jenis kalimat ...',
        acceptedAnswers: ['transitif', 'kalimat transitif'],
        sampleAnswer: 'Kalimat transitif',
        explanation: 'Kata kerja "membuat" diikuti objek "-nya" (membuatnya), sehingga termasuk kalimat transitif (kalimat yang memerlukan objek).'
      },
      {
        id: 'bi_13',
        type: 'short',
        solo: 'Unistructural',
        weight: 2,
        prompt: 'Dari cerita narasi “Anak Bermalasan” di atas, sebelum berangkat ke sekolah Andi dibawa ibunya ke ….',
        acceptedAnswers: ['panti asuhan', 'suatu panti asuhan'],
        sampleAnswer: 'Panti asuhan',
        explanation: 'Dalam teks "Anak Bermalasan", Ibu mengajak Andi melihat anak-anak yatim piatu di suatu panti asuhan agar Andi sadar pentingnya bersekolah.'
      },
      {
        id: 'bi_14',
        type: 'short',
        solo: 'Multistructural',
        weight: 2,
        passage: `Perhatikan kalimat berikut:\n"Sani menyalakan kipas angin di kamar"`,
        prompt: 'Kalimat di atas menggunakan pola .....',
        acceptedAnswers: ['spok', 's-p-o-k', 's p o k', 'subjek predikat objek keterangan'],
        sampleAnswer: 'S-P-O-K (Subjek - Predikat - Objek - Keterangan)',
        explanation: 'Sani (Subjek) + menyalakan (Predikat) + kipas angin (Objek) + di kamar (Keterangan tempat) = S-P-O-K.'
      },
      {
        id: 'bi_15',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 6,
        passage: `Bacalah teks narasi di bawah ini!\n\nMengenal Fobia\nFobia adalah ketakutan yang sangat berlebihan terhadap benda atau keadaan tertentu sehingga dapat mengganggu aktivitas penderitanya. Beberapa contoh fobia antara lain akrofobia (takut berlebihan terhadap ketinggian), klaustrofobia (takut berada di ruang sempit atau tertutup), dan hidrofobia (takut berlebihan terhadap air).\nJika ada teman yang mengalami gejala fobia, kita tidak boleh mengejeknya. Bantulah ia agar kembali tenang, misalnya dengan mendampinginya, mengajaknya menjauh dari sumber ketakutan, atau mengalihkan perhatiannya ke hal lain yang menyenangkan.`,
        prompt: 'Saat kegiatan berkemah di sekolah, teman sebangkumu tiba-tiba gemetar dan ketakutan karena melihat ruang tenda yang sempit dan tertutup. Berdasarkan bacaan di atas, jenis fobia apakah yang dialami temanmu dan tuliskan 2 langkah konkret yang akan kamu lakukan untuk menenangkannya.',
        keywords: ['klaustrofobia', 'mendampingi', 'menjauh', 'mengalihkan', 'tidak mengejek', 'tenang'],
        sampleAnswer: 'Jenis fobia yang dialami teman tersebut adalah klaustrofobia (takut berada di ruang sempit atau tertutup). Dua langkah konkret yang dilakukan: (1) Tidak mengejeknya dan segera mendampinginya keluar menjauh dari ruang tenda yang sempit; (2) Mengalihkan perhatiannya ke hal lain yang menyenangkan di tempat terbuka hingga ia kembali tenang.',
        explanation: 'Ketakutan di ruang sempit/tertutup disebut klaustrofobia. Cara menolongnya sesuai teks adalah tidak mengejek, mendampingi, mengajaknya menjauh dari sumber ketakutan, dan mengalihkan perhatiannya.'
      }
    ]
  },
  {
    id: 'mtk',
    name: 'Matematika',
    icon: '📐',
    source: 'SOAL HASIL REVISI MTK KELAS 4',
    description: 'Nilai tempat bilangan ribuan, uang rupiah, faktor/kelipatan, sifat komutatif & distributif, piktogram, luas petak satuan, komposisi bangun datar, dan pembagian bersisa.',
    materialHTML: `
      <h4>1. Bilangan Cacah &amp; Nilai Tempat (Ribuan)</h4>
      <ul>
        <li>Pada bilangan 4 angka seperti <strong>8.536</strong>: angka <strong>8</strong> bernilai 8.000 (ribuan), <strong>5</strong> bernilai 500 (ratusan), <strong>3</strong> bernilai 30 (puluhan), dan <strong>6</strong> bernilai 6 (satuan).</li>
      </ul>
      <h4>2. Operasi Hitung &amp; Sifat-Sifat Operasi</h4>
      <ul>
        <li><strong>Sifat Komutatif (Pertukaran):</strong> a + b = b + a, contohnya 12 + 8 = 8 + 12 = 20.</li>
        <li><strong>Sifat Distributif (Penyebaran):</strong> 5 × 8 = 5 × (4 + 4) = (5 × 4) + (5 × 4) = 20 + 20 = 40.</li>
        <li><strong>Pembagian Bersisa:</strong> Contoh 53 : 6 = 8 sisa 5 karena 6 × 8 = 48 dan 53 - 48 = 5.</li>
      </ul>
      <h4>3. Piktogram (Diagram Gambar)</h4>
      <ul>
        <li>Selalu perhatikan <strong>keterangan nilai simbol</strong> (misalnya ★ = 2 buku), lalu kalikan banyaknya simbol dengan nilai tersebut.</li>
      </ul>
      <div class="material-highlight">
        <strong>4. Luas Petak Satuan &amp; Penggabungan Bangun Datar:</strong><br/>
        • Luas persegi panjang = panjang × lebar petak satuan.<br/>
        • Luas persegi = sisi × sisi petak satuan.<br/>
        • Dua segitiga siku-siku sama kaki yang digabung pada sisi miringnya membentuk sebuah <strong>persegi</strong>. Jika disambung berdampingan dengan persegi lain, terbentuk <strong>persegi panjang</strong>.
      </div>
    `,
    questions: [
      {
        id: 'mtk_1',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        prompt: '1. Perpustakaan SD Negeri Usar memiliki 7.462 buku. Jika sekolah menambah koleksi buku sehingga angka 4 pada bilangan tersebut berubah menjadi angka 6 (angka lainnya tetap), pernyataan yang tepat adalah ....',
        options: [
          'Jumlah buku bertambah 20 karena nilai angka berubah dari 40 menjadi 60.',
          'Jumlah buku bertambah 200 karena nilai angka berubah dari 400 menjadi 600.',
          'Jumlah buku bertambah 2.000 karena nilai angka berubah dari 4.000 menjadi 6.000.',
          'Jumlah buku berkurang 200 karena nilai angka berubah dari 600 menjadi 400.'
        ],
        answer: 1,
        explanation: 'Pada bilangan 7.462, angka 4 menempati nilai tempat ratusan (400). Jika berubah menjadi 6 (600), maka jumlah buku bertambah 600 − 400 = 200.'
      },
      {
        id: 'mtk_2',
        type: 'pg',
        solo: 'Multistructural',
        weight: 1,
        prompt: '2. Ibu memiliki uang yang terdiri atas 8 lembar Rp1.000, 5 keping Rp100, dan 1 keping Rp200. Ibu ingin membeli perlengkapan sekolah seharga Rp9.000. Agar uangnya pas, cara penambahan uang yang tepat adalah ....',
        options: [
          'Menambah 1 keping uang Rp200.',
          'Menambah 3 keping uang Rp100.',
          'Menambah 1 keping uang Rp500.',
          'Menambah 1 lembar uang Rp1.000.'
        ],
        answer: 1,
        explanation: 'Total uang Ibu = (8 × Rp1.000) + (5 × Rp100) + (1 × Rp200) = Rp8.000 + Rp500 + Rp200 = Rp8.700. Kekurangan untuk mencapai Rp9.000 adalah Rp300, yaitu dengan menambah 3 keping uang Rp100.'
      },
      {
        id: 'mtk_3',
        type: 'pg',
        solo: 'Relational',
        weight: 1,
        prompt: '3. Pak Guru mempunyai 56 bibit cabai yang akan ditanam ke dalam beberapa pot dengan jumlah sama banyak tanpa sisa. Pernyataan berikut yang SALAH adalah ....',
        options: [
          'Jika menggunakan 7 pot, setiap pot berisi 8 bibit.',
          'Jika menggunakan 8 pot, setiap pot berisi 7 bibit.',
          'Jika menggunakan 6 pot, setiap pot berisi 9 bibit.',
          'Jika menggunakan 4 pot, setiap pot berisi 14 bibit.'
        ],
        answer: 2,
        explanation: '6 × 9 = 54, bukan 56 (bersisa 2 bibit). Jadi 6 bukan faktor dari 56.'
      },
      {
        id: 'mtk_4',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 2,
        prompt: '4. Perhatikan bilangan 8.536! Pernyataan yang tepat mengenai nilai tempat dan penguraian bilangan tersebut adalah .... (Jawaban benar lebih dari satu)',
        options: [
          'Angka 8 menempati nilai tempat ribuan dan bernilai 8.000.',
          'Angka 5 menempati nilai tempat ratusan dan bernilai 50.',
          'Angka 3 menempati nilai tempat puluhan dan bernilai 30.',
          'Bilangan 8.536 dapat diuraikan menjadi 8.000 + 500 + 30 + 6.'
        ],
        answer: [0, 2, 3],
        explanation: 'A, C, dan D benar. Pernyataan B salah karena angka 5 pada ratusan bernilai 500, bukan 50.'
      },
      {
        id: 'mtk_5',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 2,
        prompt: '5. Ibu membeli 5 kotak pensil. Setiap kotak berisi 8 pensil. Rani menghitung jumlah seluruh pensil menggunakan sifat distributif dengan menguraikan angka 8 menjadi 4 + 4.\nBerdasarkan cerita tersebut, pernyataan yang benar adalah ....',
        options: [
          '5 × 8 dapat diubah menjadi 5 × (4 + 4).',
          '5 × 8 = (5 × 4) + (5 × 4).',
          'Jumlah seluruh pensil adalah 5 + 8 = 13 pensil.',
          'Jumlah seluruh pensil adalah 40 karena 20 + 20 = 40.'
        ],
        answer: [0, 1, 3],
        explanation: 'A, B, dan D benar sesuai sifat distributif perkalian terhadap penjumlahan: 5 × (4 + 4) = 20 + 20 = 40.'
      },
      {
        id: 'mtk_6',
        type: 'pgk',
        solo: 'Relational',
        weight: 2,
        visual: 'mtk_piktogram_buku',
        prompt: '6. Perhatikan piktogram penjualan buku di koperasi sekolah selama tiga hari berikut! (Keterangan: ★ = 2 buku)\nBerilah tanda centang (✓) pada semua pernyataan yang benar!',
        options: [
          'Buku yang terjual pada hari Senin sebanyak 6 buku dan hari Rabu 8 buku.',
          'Buku yang terjual pada hari Selasa sebanyak 12 buku, yaitu 6 buku lebih banyak daripada hari Senin.',
          'Buku yang terjual pada hari Rabu sebanyak 4 buku karena terdapat 4 gambar bintang.',
          'Selisih penjualan buku hari Selasa dan hari Rabu adalah 4 buku.'
        ],
        answer: [0, 1, 3],
        explanation: 'Senin = 3 × 2 = 6 buku; Selasa = 6 × 2 = 12 buku; Rabu = 4 × 2 = 8 buku. Selisih Selasa dan Rabu = 12 − 8 = 4 buku. Jadi A, B, dan D benar.'
      },
      {
        id: 'mtk_7',
        type: 'tf',
        solo: 'Multistructural',
        weight: 4,
        prompt: '7. Perhatikan kalimat matematika berikut: 35 + [  ] = 80\nTentukan Betul atau Salah untuk setiap pernyataan berikut!',
        statements: [
          'Bilangan pengganti kotak adalah 45 karena 80 − 35 = 45.',
          'Jika kotak diisi bilangan 40, hasil penjumlahannya menjadi 80.',
          'Penjumlahan 35 + 45 menghasilkan nilai yang sama dengan 80.',
          'Bilangan pengganti kotak adalah 55 karena 35 + 55 = 80.'
        ],
        answer: [true, false, true, false],
        explanation: '80 − 35 = 45. Jadi pernyataan 1 & 3 Betul, sedangkan pernyataan 2 (35+40=75) dan 4 (35+55=90) Salah.'
      },
      {
        id: 'mtk_8',
        type: 'tf',
        solo: 'Multistructural',
        weight: 4,
        prompt: '8. Rani menghitung 12 apel + 8 jeruk, sedangkan Budi menghitung 8 jeruk + 12 apel (12 + 8 = 8 + 12).\nTentukan Betul atau Salah untuk setiap pernyataan berikut!',
        statements: [
          'Operasi tersebut menggunakan sifat komutatif penjumlahan.',
          'Hasil dari 12 + 8 dan 8 + 12 sama-sama 20.',
          'Pertukaran urutan bilangan pada penjumlahan tidak mengubah hasilnya.',
          'Jika kedua bilangan dikalikan (12 × 8), hasilnya sama dengan hasil penjumlahannya.'
        ],
        answer: [true, true, true, false],
        explanation: 'Pernyataan 1, 2, dan 3 Betul (sifat komutatif). Pernyataan 4 Salah karena 12 × 8 = 96 ≠ 20.'
      },
      {
        id: 'mtk_9',
        type: 'matching',
        solo: 'Multistructural',
        weight: 4,
        prompt: '9. Pasangkan ukuran bangun datar pada kolom kiri dengan luas petak satuannya pada kolom kanan!',
        leftItems: [
          'Persegi panjang dengan panjang 6 petak dan lebar 4 petak',
          'Persegi dengan panjang sisi 5 petak',
          'Bangun yang tersusun dari 3 baris dan setiap baris 4 petak',
          'Bangun yang tersusun dari 5 baris dan setiap baris 6 petak'
        ],
        rightOptions: [
          '12 satuan persegi',
          '25 satuan persegi',
          '24 satuan persegi',
          '30 satuan persegi'
        ],
        answer: [2, 1, 0, 3],
        explanation: '1) 6 × 4 = 24 satuan persegi; 2) 5 × 5 = 25 satuan persegi; 3) 3 × 4 = 12 satuan persegi; 4) 5 × 6 = 30 satuan persegi.'
      },
      {
        id: 'mtk_10',
        type: 'matching',
        solo: 'Multistructural',
        weight: 4,
        prompt: '10. Pasangkan operasi hitung berikut dengan hasil yang tepat!',
        leftItems: [
          '25 + 15',
          '18 + 12',
          '6 × (5 + 2)',
          '4 × (6 + 3)'
        ],
        rightOptions: ['40', '30', '36', '42'],
        answer: [0, 1, 3, 2],
        explanation: '25 + 15 = 40; 18 + 12 = 30; 6 × (5 + 2) = 6 × 7 = 42; 4 × (6 + 3) = 4 × 9 = 36.'
      },
      {
        id: 'mtk_11',
        type: 'short',
        solo: 'Relational',
        weight: 2,
        visual: 'mtk_komposisi_bangun',
        prompt: '11. Amati gambar di atas! Jika kedua segitiga digabungkan pada sisi miringnya menjadi sebuah persegi lalu disambungkan berdampingan dengan persegi tersebut, bangun datar baru yang terbentuk adalah ....',
        acceptedAnswers: ['persegi panjang'],
        sampleAnswer: 'Persegi panjang',
        explanation: 'Dua persegi berukuran sama yang disambungkan berdampingan membentuk bangun datar persegi panjang.'
      },
      {
        id: 'mtk_12',
        type: 'short',
        solo: 'Unistructural',
        weight: 2,
        visual: 'mtk_dekomposisi_bangun',
        prompt: '12. Perhatikan gambar di atas! Jika bangun gabungan tersebut diuraikan berdasarkan garis putus-putus, bangun tersebut tersusun dari bangun persegi dan bangun ....',
        acceptedAnswers: ['segitiga', 'segitiga siku-siku', '2 segitiga', 'dua segitiga'],
        sampleAnswer: 'Segitiga',
        explanation: 'Gambar memperlihatkan penguraian menjadi 1 bangun persegi di tengah dan bangun segitiga siku-siku di sisinya.'
      },
      {
        id: 'mtk_13',
        type: 'essay',
        solo: 'Relational',
        weight: 7,
        visual: 'mtk_piktogram_panen',
        prompt: '13. Perhatikan piktogram hasil panen kebun sekolah di atas! (Keterangan: ★ = 2 buah)\na. Berapa banyak hasil panen cabai?\nb. Berapa banyak hasil panen tomat?\nc. Berapa jumlah seluruh hasil panen ketiga tanaman tersebut?\nd. Tanaman apa yang hasil panennya paling banyak, dan berapa selisihnya dengan hasil panen cabai?',
        keywords: ['6', '10', '24', 'tomat', '4'],
        sampleAnswer: 'a. Hasil panen cabai = 3 × 2 = 6 buah.\nb. Hasil panen tomat = 5 × 2 = 10 buah.\nc. Hasil panen terong = 4 × 2 = 8 buah. Jumlah seluruh hasil panen = 6 + 10 + 8 = 24 buah.\nd. Tanaman dengan hasil panen paling banyak adalah Tomat (10 buah). Selisih dengan cabai = 10 − 6 = 4 buah.',
        explanation: 'Kunci: a. 3 × 2 = 6 buah; b. 5 × 2 = 10 buah; c. 6 + 10 + 8 = 24 buah; d. Tomat (10 buah), selisih dengan cabai = 10 − 6 = 4 buah.'
      },
      {
        id: 'mtk_14',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 7,
        prompt: '14. Siti mempunyai uang tabungan sebesar Rp8.700. Ia ingin menukarkan uang tersebut dengan pecahan uang rupiah yang berlaku saat ini (seperti Rp5.000, Rp2.000, Rp1.000, Rp500, Rp200, atau Rp100).\nTuliskan 2 cara berbeda untuk menyusun uang Rp8.700 tersebut beserta perhitungan penjumlahannya!',
        keywords: ['8.700', '5.000', '2.000', '1.000', '500', '200'],
        sampleAnswer: 'Cara 1: 1 lembar Rp5.000 + 3 lembar Rp1.000 + 1 keping Rp500 + 1 keping Rp200 = Rp8.700.\nCara 2: 4 lembar Rp2.000 + 1 keping Rp500 + 2 keping Rp100 = Rp8.700.',
        explanation: 'Berbagai kombinasi pecahan rupiah yang berjumlah tepat Rp8.700 dinyatakan benar.'
      },
      {
        id: 'mtk_15',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 7,
        prompt: '15. Pak Tani mempunyai 53 bibit cabai. Bibit tersebut akan ditanam ke dalam 6 pot dengan jumlah yang sama banyak.\na. Tuliskan kalimat matematika untuk menyelesaikan masalah tersebut!\nb. Berapa bibit cabai yang dapat ditanam pada setiap pot?\nc. Berapa bibit cabai yang tersisa?\nd. Jika Pak Tani membeli lagi 6 bibit cabai, bagaimana pembagian bibit sekarang? Jelaskan jawabanmu!',
        keywords: ['53', '6', '8', '5', '59', '9'],
        sampleAnswer: 'a. Kalimat matematika: 53 : 6 = 8 sisa 5.\nb. Setiap pot mendapatkan 8 bibit cabai.\nc. Sisa bibit adalah 5 bibit.\nd. Setelah membeli 6 bibit: 53 + 6 = 59 bibit. Maka 59 : 6 = 9 sisa 5. Jadi, setiap pot mendapatkan 9 bibit dan tetap tersisa 5 bibit.',
        explanation: '53 : 6 = 8 sisa 5. Jika ditambah 6 bibit menjadi 59 bibit, maka 59 : 6 = 9 sisa 5.'
      }
    ]
  },
  {
    id: 'ipas',
    name: 'IPAS',
    icon: '🌱',
    source: 'SDN BATU PUTIH (Naskah SAS IPAS Kelas 4)',
    description: 'Bagian tumbuhan dan fungsinya, proses fotosintesis, wujud benda dan perubahannya, gaya dan gerak, magnet, serta bentuk dan perubahan energi.',
    materialHTML: `
      <h4>1. Bagian Tubuh Tumbuhan &amp; Proses Fotosintesis</h4>
      <ul>
        <li><strong>Akar:</strong> menyerap air dan zat hara dari dalam tanah serta memperkukuh tumbuhan.</li>
        <li><strong>Batang:</strong> menopang tumbuhan dan menyalurkan air/makanan.</li>
        <li><strong>Daun:</strong> tempat berlangsungnya <strong>fotosintesis</strong> (membuat makanan menggunakan cahaya matahari, air, dan karbon dioksida).</li>
        <li><strong>Bunga:</strong> berperan sebagai alat perkembangbiakan tumbuhan.</li>
      </ul>
      <h4>2. Wujud Benda &amp; Perubahan Wujud</h4>
      <ul>
        <li><strong>Mencair:</strong> padat menjadi cair (contoh: es batu diletakkan di tempat terbuka menerima panas).</li>
        <li><strong>Membeku:</strong> cair menjadi padat (contoh: air didinginkan dalam freezer melepaskan panas).</li>
        <li><strong>Menguap:</strong> cair menjadi gas (contoh: air dipanaskan menjadi uap).</li>
      </ul>
      <div class="material-highlight">
        <strong>3. Gaya &amp; Perubahan Energi:</strong><br/>
        • <strong>Gaya</strong> dapat membuat benda diam menjadi bergerak, mengubah arah gerak benda (misal bola menabrak dinding), dan mengubah bentuk benda. <strong>Magnet</strong> dapat menarik benda berbahan besi.<br/>
        • <strong>Energi kinetik</strong> adalah energi yang membuat benda bergerak. Contoh perubahan energi listrik: menjadi panas (setrika, penanak nasi) dan menjadi cahaya (lampu).
      </div>
    `,
    questions: [
      {
        id: 'ipas_1',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        prompt: '1. Bagian tumbuhan yang menyerap air dan zat hara dari tanah adalah …',
        options: ['daun', 'bunga', 'akar', 'buah'],
        answer: 2,
        explanation: 'Akar berfungsi menyerap air dan zat hara (mineral) dari dalam tanah.'
      },
      {
        id: 'ipas_2',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        prompt: '2. Perubahan wujud dari cair menjadi gas disebut …',
        options: ['membeku', 'menguap', 'mencair', 'mengembun'],
        answer: 1,
        explanation: 'Perubahan wujud benda cair menjadi gas disebut menguap.'
      },
      {
        id: 'ipas_3',
        type: 'pg',
        solo: 'Unistructural',
        weight: 1,
        prompt: '3. Benda yang dapat menarik benda berbahan besi adalah …',
        options: ['magnet', 'karet', 'kayu', 'kertas'],
        answer: 0,
        explanation: 'Magnet memiliki gaya tarik terhadap benda-benda magnetis seperti besi dan baja.'
      },
      {
        id: 'ipas_4',
        type: 'short',
        solo: 'Unistructural',
        weight: 1,
        prompt: '4. Isian: Daun menggunakan cahaya matahari untuk membuat makanan melalui proses yang disebut __________.',
        acceptedAnswers: ['fotosintesis'],
        sampleAnswer: 'Fotosintesis',
        explanation: 'Fotosintesis adalah proses tumbuhan hijau membuat makanan sendiri dengan bantuan cahaya matahari.'
      },
      {
        id: 'ipas_5',
        type: 'short',
        solo: 'Unistructural',
        weight: 1,
        prompt: '5. Isian: Energi yang membuat benda bergerak disebut energi __________.',
        acceptedAnswers: ['kinetik', 'gerak'],
        sampleAnswer: 'Kinetik',
        explanation: 'Energi yang dimiliki atau membuat benda bergerak disebut energi kinetik.'
      },
      {
        id: 'ipas_6',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 3,
        prompt: '6. Bagian tumbuhan dan fungsinya yang tepat adalah … (Pilih semua jawaban yang benar)',
        options: [
          'akar menyerap air dari tanah',
          'batang menopang tumbuhan',
          'daun menyerap air dari tanah',
          'bunga dapat berperan dalam perkembangbiakan'
        ],
        answer: [0, 1, 3],
        explanation: 'A, B, dan D benar. Daun berfungsi sebagai tempat fotosintesis, bukan menyerap air dari tanah.'
      },
      {
        id: 'ipas_7',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 3,
        prompt: '7. Tumbuhan memerlukan hal-hal berikut untuk melakukan fotosintesis, yaitu … (Pilih semua jawaban yang benar)',
        options: ['cahaya matahari', 'air', 'karbon dioksida', 'pasir'],
        answer: [0, 1, 2],
        explanation: 'Bahan dan energi yang dibutuhkan untuk fotosintesis adalah cahaya matahari, air, dan karbon dioksida (serta klorofil).'
      },
      {
        id: 'ipas_8',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 3,
        prompt: '8. Es batu yang diletakkan di tempat terbuka lama-kelamaan menjadi air. Pernyataan yang benar tentang peristiwa ini adalah … (Pilih semua jawaban yang benar)',
        options: [
          'es mengalami perubahan wujud',
          'es mencair karena menerima panas',
          'air berubah menjadi benda padat',
          'wujud benda berubah dari padat menjadi cair'
        ],
        answer: [0, 1, 3],
        explanation: 'Es batu menyerap kalor/panas dari udara sekitar sehingga mencair dari wujud padat menjadi cair (A, B, D benar).'
      },
      {
        id: 'ipas_9',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 3,
        prompt: '9. Pernyataan yang benar tentang gaya adalah … (Pilih semua jawaban yang benar)',
        options: [
          'gaya dapat membuat benda diam menjadi bergerak',
          'gaya dapat mengubah arah gerak benda',
          'gaya hanya dapat diberikan dengan menyentuh benda',
          'gaya dapat mengubah bentuk benda'
        ],
        answer: [0, 1, 3],
        explanation: 'A, B, dan D benar. Pernyataan C salah karena ada gaya tak sentuh seperti gaya gravitasi dan gaya magnet.'
      },
      {
        id: 'ipas_10',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 2,
        prompt: '10. Isian: Lengkapilah nama perubahan wujud berikut.',
        fields: [
          { label: 'a. Air menjadi es:', accepted: ['membeku'], sample: 'Membeku' },
          { label: 'b. Air yang dipanaskan berubah menjadi uap:', accepted: ['menguap'], sample: 'Menguap' }
        ],
        explanation: 'Air menjadi es disebut membeku; air dipanaskan menjadi uap disebut menguap.'
      },
      {
        id: 'ipas_11',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 2,
        prompt: '11. Isian: Tuliskan satu contoh perubahan energi listrik menjadi energi panas dan satu contoh perubahan energi listrik menjadi energi cahaya.',
        fields: [
          { label: 'a. Energi listrik menjadi panas:', accepted: ['setrika', 'penanak nasi', 'rice cooker', 'kompor listrik', 'oven', 'dispenser', 'solder'], sample: 'Setrika atau penanak nasi' },
          { label: 'b. Energi listrik menjadi cahaya:', accepted: ['lampu', 'senter', 'televisi', 'layar hp'], sample: 'Lampu' }
        ],
        explanation: 'Contoh listrik menjadi panas: setrika/penanak nasi; listrik menjadi cahaya: lampu.'
      },
      {
        id: 'ipas_12',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '12. Rani meletakkan satu tanaman di dekat jendela dan satu tanaman lain di dalam lemari tertutup. Kedua tanaman disiram dengan jumlah air yang sama. Menurutmu, tanaman mana yang lebih mungkin tumbuh dengan baik? Jelaskan hubungan antara cahaya matahari dan fotosintesis.',
        keywords: ['jendela', 'cahaya', 'fotosintesis', 'makanan'],
        sampleAnswer: 'Tanaman di dekat jendela lebih mungkin tumbuh dengan baik karena memperoleh cahaya matahari yang cukup untuk melakukan proses fotosintesis. Fotosintesis membantu tumbuhan membuat makanan sehingga dapat tumbuh subur dan sehat.',
        explanation: 'Rubrik (Maks 6): Menyebut tanaman dekat jendela tumbuh lebih baik (2), membutuhkan cahaya matahari untuk fotosintesis (2), fotosintesis membuat makanan (2).'
      },
      {
        id: 'ipas_13',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '13. Adi mendorong bola hingga bergerak, lalu bola itu menabrak dinding dan berubah arah. Jelaskan bagaimana gaya memengaruhi gerak bola dalam dua peristiwa tersebut.',
        keywords: ['dorongan', 'bergerak', 'dinding', 'arah'],
        sampleAnswer: 'Dorongan dari tangan Adi memberikan gaya sehingga bola yang semula diam menjadi bergerak. Saat bola menabrak dinding, dinding memberikan gaya pantul pada bola sehingga mengubah arah gerak bola tersebut.',
        explanation: 'Rubrik (Maks 6): Dorongan membuat bola bergerak (2), dinding memberikan gaya pada bola (2), gaya mengubah arah gerak bola (2).'
      },
      {
        id: 'ipas_14',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '14. Ibu memasukkan air ke dalam cetakan es, kemudian menyimpannya di dalam freezer. Setelah beberapa waktu, air berubah menjadi es. Jelaskan perubahan wujud yang terjadi dan apa yang menyebabkan perubahan tersebut.',
        keywords: ['cair', 'padat', 'membeku', 'dingin', 'panas'],
        sampleAnswer: 'Air mengalami perubahan wujud dari benda cair menjadi benda padat yang disebut membeku. Penyebabnya adalah air didinginkan di dalam freezer sehingga air melepaskan panas (kalor) dan membeku menjadi es.',
        explanation: 'Rubrik (Maks 6): Cair menjadi padat (2), disebut membeku (2), didinginkan dan melepaskan panas (2).'
      },
      {
        id: 'ipas_15',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 10,
        prompt: '15. Mengamati pertumbuhan tanaman:\nKetika dua biji kacang hijau ditanam di dua wadah berbeda. Letakkan satu wadah di tempat yang mendapat cahaya matahari dan satu lagi di tempat gelap. Beri keduanya jumlah air yang sama selama beberapa hari.\nPerubahan apa yang terjadi pada kedua tanaman tersebut? Jelaskan dengan memuat:\n- tempat setiap tanaman diletakkan;\n- perubahan yang kamu amati;\n- tanaman yang tumbuh lebih baik;\n- kesimpulan tentang pengaruh cahaya terhadap pertumbuhan tanaman.',
        keywords: ['terang', 'gelap', 'pucat', 'hijau', 'fotosintesis', 'cahaya'],
        sampleAnswer: '1. Tempat diletakkan: Wadah A diletakkan di tempat terang (terkena cahaya matahari), sedangkan Wadah B diletakkan di tempat gelap.\n2. Hasil pengamatan: Tanaman di tempat terang berdaun hijau segar dan berbatang kokoh, sedangkan tanaman di tempat gelap tumbuh pucat/kekuningan dan batangnya lemah.\n3. Tanaman yang tumbuh lebih baik adalah tanaman di tempat yang mendapat cahaya matahari.\n4. Kesimpulan: Cahaya matahari sangat berpengaruh terhadap pertumbuhan tanaman karena diperlukan daun untuk melakukan fotosintesis.',
        explanation: 'Rubrik (Maks 10): Lokasi kedua tanaman (2), uraian perubahan kedua tanaman (3), penentuan tanaman terbaik (2), kesimpulan hubungan cahaya & fotosintesis (2), kerapian laporan (1).'
      }
    ]
  },
  {
    id: 'pancasila',
    name: 'Pendidikan Pancasila',
    icon: '🇮🇩',
    source: 'Revisi Naskah SAS Pendidikan Pancasila Kelas IV (SDN SP 3 Prode)',
    description: 'Keberagaman suku, bahasa, agama, sikap toleransi, struktur wilayah RT, RW, Desa/Kelurahan, Kecamatan dalam NKRI, serta kerja sama/gotong royong.',
    materialHTML: `
      <h4>1. Keberagaman Identitas &amp; Sikap Menghargai (Bhinneka Tunggal Ika)</h4>
      <ul>
        <li>Indonesia memiliki beragam suku bangsa, bahasa daerah, pakaian adat, makanan tradisional, dan agama.</li>
        <li><strong>Sikap toleransi beragama:</strong> mempersilakan teman beribadah sesuai waktunya dan tidak mengganggu.</li>
        <li><strong>Sikap menghargai budaya:</strong> memuji pakaian adat daerah lain, mencicipi makanan khas dengan sopan, dan tidak menertawakan logat bicara teman.</li>
      </ul>
      <h4>2. Struktur Wilayah Administratif dalam NKRI</h4>
      <ul>
        <li>Urutan wilayah dari <strong>terkecil ke terbesar</strong>: <strong>RT → RW (Dusun) → Desa / Kelurahan → Kecamatan → Kabupaten / Kota → Provinsi → NKRI</strong>.</li>
        <li>Pemerintahan tingkat <strong>Desa</strong> dipimpin oleh seorang <strong>Kepala Desa</strong> (sedangkan Kelurahan dipimpin Lurah).</li>
      </ul>
      <div class="material-highlight">
        <strong>3. Gotong Royong Memperkuat Persatuan NKRI:</strong><br/>
        Kerja sama lintas suku dan agama (seperti kerja bakti membersihkan selokan, memperbaiki jembatan, atau mengatur jadwal kegiatan warga secara adil dengan bahasa Indonesia sebagai bahasa persatuan) membuat pekerjaan berat menjadi ringan serta mempererat persatuan NKRI.
      </div>
    `,
    questions: [
      {
        id: 'pp_1',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '1. Pada hari pertama masuk sekolah, kelas IV kedatangan murid baru bernama I Putu Gede. Saat memperkenalkan diri, ia bercerita bahwa keluarganya berasal dari Pulau Bali dan di rumah sehari-hari menggunakan bahasa Bali. Berdasarkan cerita tersebut, identitas suku bangsa I Putu Gede adalah ....',
        options: ['Suku Sasak', 'Suku Bali', 'Suku Samawa', 'Suku Bugis'],
        answer: 1,
        explanation: 'Bacaan menyebutkan secara langsung bahwa keluarga I Putu Gede berasal dari Pulau Bali dan berbahasa Bali.'
      },
      {
        id: 'pp_2',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '2. Rina, Siti, dan Maria sedang mengerjakan tugas kelompok di rumah Maria pada hari Minggu pagi. Pukul 08.00, Maria meminta izin sebentar untuk bersiap pergi beribadah ke gereja bersama keluarganya. Sikap menghargai identitas agama yang sebaiknya dilakukan oleh Rina dan Siti adalah ....',
        options: [
          'Memaksa Maria menyelesaikan tugas kelompok terlebih dahulu sebelum pergi',
          'Mempersilakan Maria beribadah dan melanjutkan kerja kelompok setelah ia pulang',
          'Meninggalkan rumah Maria tanpa berpamitan karena merasa kesal menunggu',
          'Mengajak Maria bermain di halaman agar tidak jadi pergi beribadah'
        ],
        answer: 1,
        explanation: 'Menghargai perbedaan agama ditunjukkan dengan memberi kesempatan teman menjalankan ibadah sesuai keyakinannya tanpa menghalangi.'
      },
      {
        id: 'pp_3',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        visual: 'pancasila_denah_plampang',
        prompt: '3. Perhatikan gambar denah lingkungan tempat tinggal di atas dengan cermat!\nBerdasarkan Gambar 1 di atas, rumah Edo berada di RT 01 RW 01. Wilayah tempat tinggal Edo tersebut merupakan bagian langsung dari wilayah pemerintahan ....',
        options: [
          'Desa Sepakat',
          'Dusun Melati',
          'Desa SP 3 Prode',
          'Kantor Kecamatan Plampang'
        ],
        answer: 2,
        explanation: 'Pada Gambar 1, kotak RT 01 dan RT 02 berada di dalam RW 01 (Dusun Mawar) yang terletak di dalam wilayah Desa SP 3 Prode.'
      },
      {
        id: 'pp_4',
        type: 'short',
        solo: 'Unistructural',
        weight: 2,
        prompt: '4. Di pusat wilayah Desa SP 3 Prode terdapat Balai Desa yang berfungsi sebagai kantor pelayanan masyarakat dan tempat musyawarah warga. Pemerintahan di tingkat desa tersebut dipimpin oleh seorang ............',
        acceptedAnswers: ['kepala desa', 'kades'],
        sampleAnswer: 'Kepala Desa',
        explanation: 'Dalam struktur pemerintahan wilayah Indonesia, pemimpin wilayah desa adalah Kepala Desa (sedangkan kelurahan dipimpin Lurah).'
      },
      {
        id: 'pp_5',
        type: 'short',
        solo: 'Unistructural',
        weight: 2,
        prompt: '5. Murid kelas IV bersama-sama membersihkan ruang kelas dan taman sekolah setiap hari Jumat pagi. Ada yang menyapu lantai, mengelap kaca, dan menyiram tanaman. Dengan bekerja sama, pekerjaan yang semula terasa berat dan lama akan menjadi lebih ............',
        acceptedAnswers: ['ringan', 'cepat selesai', 'mudah', 'terasa ringan', 'praktis'],
        sampleAnswer: 'ringan / cepat selesai',
        explanation: 'Kerja sama membagi tugas kepada banyak orang sehingga pekerjaan berat menjadi lebih ringan dan cepat selesai.'
      },
      {
        id: 'pp_6',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        visual: 'pancasila_grafik_suku',
        prompt: '6. Perhatikan grafik data keberagaman suku bangsa murid Kelas IV SDN SP 3 Prode di atas!\nBerdasarkan informasi pada Gambar 2, berilah tanda centang (✓) pada pernyataan-pernyataan yang BENAR! (Pilih lebih dari satu jawaban)',
        options: [
          'Murid yang berasal dari suku Sumbawa (Samawa) berjumlah paling banyak di kelas IV.',
          'Jumlah murid suku Sasak dan suku Bali jika digabungkan sama dengan jumlah murid suku Jawa.',
          'Selisih jumlah murid suku Sasak dan suku Bugis adalah 2 orang anak.',
          'Murid suku Bugis berjumlah lebih banyak daripada murid suku Jawa.'
        ],
        answer: [0, 2],
        explanation: 'Pernyataan 1 benar (Sumbawa = 10 anak, terbanyak). Pernyataan 3 benar (Sasak 6 − Bugis 4 = 2 anak). Pernyataan 2 salah (6 + 3 = 9 ≠ 5). Pernyataan 4 salah (4 < 5).'
      },
      {
        id: 'pp_7',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '7. Pada peringatan Hari Sumpah Pemuda, SDN SP 3 Prode mengadakan kegiatan "Pentas Budaya dan Makanan Tradisional Nusantara". Setiap murid membawa makanan khas daerahnya dan mengenakan pakaian adat masing-masing. Sikap menghargai keberagaman budaya teman yang tepat ditunjukkan oleh pernyataan .... (Pilih lebih dari satu jawaban)',
        options: [
          'Memuji keindahan pakaian adat daerah teman meskipun berbeda dengan daerah asal kita.',
          'Mengejek nama makanan tradisional teman karena belum pernah mencicipinya.',
          'Mau mencicipi makanan khas daerah teman dengan sopan saat ditawari.',
          'Hanya mau berteman dan berfoto dengan teman yang memakai pakaian adat sama.'
        ],
        answer: [0, 2],
        explanation: 'Memuji pakaian adat dan mau mencicipi makanan tradisional teman dengan sopan merupakan sikap menghargai keberagaman budaya.'
      },
      {
        id: 'pp_8',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '8. Warga di lingkungan tempat tinggal Beni berasal dari berbagai daerah dan latar belakang pekerjaan yang berbeda. Perilaku kerja sama dalam keberagaman yang dapat mempererat persatuan dan kesatuan di lingkungan sekitar adalah .... (Pilih lebih dari satu jawaban)',
        options: [
          'Warga bergotong royong memperbaiki jembatan desa yang rusak bersama-sama.',
          'Setiap warga hanya mau membersihkan halaman rumahnya sendiri dan membiarkan selokan tersumbat.',
          'Para pemuda dari berbagai suku bekerja sama menjadi panitia lomba peringatan HUT RI.',
          'Warga saling membantu menyiapkan tenda saat tetangga yang berbeda agama mengadakan acara hajatan.'
        ],
        answer: [0, 2, 3],
        explanation: 'Pernyataan 1, 3, dan 4 menunjukkan kerja sama nyata dalam keberagaman sosial, budaya, dan agama.'
      },
      {
        id: 'pp_9',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 3,
        prompt: '9. Perhatikan identitas dua orang sahabat di Kelas IV berikut ini! Lengkapilah nama tempat ibadah dan hari raya yang sesuai!',
        fields: [
          { label: '1a. Ahmad Fauzi (Suku Sasak – Agama Islam) → Nama Tempat Ibadah:', accepted: ['masjid', 'musala', 'musholla', 'mesjid'], sample: 'Masjid / Musala' },
          { label: '1b. Ahmad Fauzi (Agama Islam) → Contoh Hari Raya:', accepted: ['idulfitri', 'idul fitri', 'iduladha', 'idul adha', 'maulid nabi', 'isra miraj'], sample: 'Idulfitri / Iduladha' },
          { label: '2a. Ni Luh Putu Ayu (Suku Bali – Agama Hindu) → Nama Tempat Ibadah:', accepted: ['pura'], sample: 'Pura' },
          { label: '2b. Ni Luh Putu Ayu (Agama Hindu) → Contoh Hari Raya:', accepted: ['nyepi', 'galungan', 'kuningan', 'saraswati'], sample: 'Nyepi / Galungan / Kuningan' }
        ],
        explanation: 'Umat Islam beribadah di Masjid/Musala (Hari Raya Idulfitri, Iduladha). Umat Hindu beribadah di Pura (Hari Raya Nyepi, Galungan, Kuningan).'
      },
      {
        id: 'pp_10',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 3,
        visual: 'pancasila_denah_plampang',
        prompt: '10. Amatilah kembali Gambar 1 (Denah Lingkungan Tempat Tinggal Kecamatan Plampang)! Tuliskan dua contoh fasilitas umum yang terletak di wilayah RW 02 (Dusun Melati) Desa SP 3 Prode!',
        fields: [
          { label: 'Fasilitas Umum 1:', accepted: ['balai desa', 'sdn sp 3 prode', 'sd', 'sekolah', 'lapangan'], sample: 'Balai Desa' },
          { label: 'Fasilitas Umum 2:', accepted: ['balai desa', 'sdn sp 3 prode', 'sd', 'sekolah', 'lapangan'], sample: 'SDN SP 3 Prode (atau Lapangan)' }
        ],
        explanation: 'Pada Gambar 1 di kotak RW 02 (Dusun Melati) tercantum fasilitas umum berupa Balai Desa, SDN SP 3 Prode, dan Lapangan.'
      },
      {
        id: 'pp_11',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 3,
        prompt: '11. Rumah Lani terletak di RT 04 RW 02. Apabila keluarga Lani ingin mengurus surat keterangan kependudukan di tingkat pemerintahan tepat di atas RW, maka mereka harus mendatangi kantor pemerintahan tingkat (1) yang wilayahnya berada di bawah koordinasi (2).',
        fields: [
          { label: '(1) Tingkat pemerintahan tepat di atas RW:', accepted: ['desa', 'kelurahan', 'desa sp 3 prode', 'desa/kelurahan'], sample: 'Desa / Kelurahan (Desa SP 3 Prode)' },
          { label: '(2) Wilayah koordinasi di atas Desa/Kelurahan:', accepted: ['kecamatan', 'kecamatan plampang'], sample: 'Kecamatan (Kecamatan Plampang)' }
        ],
        explanation: 'Urutan tingkatan wilayah administratif dari bawah ke atas: RT → RW → Desa/Kelurahan → Kecamatan.'
      },
      {
        id: 'pp_12',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        passage: `Bacalah cerita berikut!\nSaat jam istirahat, Bagas yang berasal dari Jawa berbicara menggunakan logat daerahnya yang kental ketika meminjam penghapus milik Dodi. Dodi dan beberapa temannya justru menertawakan cara bicara Bagas sehingga Bagas merasa malu dan tidak mau bergabung bermain lagi.`,
        prompt: '12. a. Mengapa tindakan Dodi dan teman-temannya tidak sesuai dengan sikap menghargai identitas teman?\nb. Tuliskan dua langkah nyata yang harus dilakukan Dodi untuk memperbaiki kesalahannya agar kerukunan di kelas kembali terjaga!',
        keywords: ['logat', 'identitas', 'budaya', 'malu', 'maaf', 'bermain'],
        sampleAnswer: 'a. Karena logat bahasa daerah adalah bagian dari identitas budaya yang harus dihormati; menertawakannya melukai perasaan dan merendahkan teman.\nb. (1) Meminta maaf secara tulus kepada Bagas; (2) Mengajak Bagas bermain bersama kembali dan tidak mengulangi ejekan.',
        explanation: 'Rubrik (Maks 6): Analisis alasan logis (2) + 2 langkah nyata memperbaiki kesalahan (4).'
      },
      {
        id: 'pp_13',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        visual: 'pancasila_denah_dan_grafik',
        prompt: '13. Amatilah kembali Gambar 1 (Denah Wilayah) dan Gambar 2 (Grafik Keberagaman Suku)! Warga Desa SP 3 Prode berasal dari beragam suku bangsa dan merupakan bagian dari wilayah Negara Kesatuan Republik Indonesia (NKRI). Menurutmu, apa yang akan terjadi pada persatuan NKRI apabila warga di tingkat RT dan Desa selalu menjaga kerukunan antarsuku? Jelaskan alasanmu!',
        keywords: ['kuat', 'damai', 'bersatu', 'rt', 'desa', 'nkri', 'bagian'],
        sampleAnswer: 'Persatuan dan keutuhan NKRI akan tetap kuat, aman, dan damai. Alasannya, NKRI tersusun dari wilayah-wilayah kecil mulai dari RT, RW, Desa, Kecamatan, Kabupaten, hingga Provinsi. Jika warga di tingkat paling bawah (RT/Desa) hidup rukun tanpa perpecahan, maka seluruh wilayah Indonesia juga akan bersatu.',
        explanation: 'Rubrik (Maks 6): Menjelaskan akibat positif bagi NKRI dan mengaitkan struktur wilayah kecil (RT/Desa) sebagai bagian pembentuk NKRI.'
      },
      {
        id: 'pp_14',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '14. Hujan deras semalaman menyebabkan saluran air di Desa SP 3 Prode tersumbat sampah sehingga air meluap ke jalan. Warga dari berbagai suku dan agama segera keluar rumah membawa cangkul dan sapu untuk bergotong royong membersihkannya. Jelaskan bagaimana kerja sama warga yang berbeda-beda tersebut dapat memperkuat persatuan dan kesatuan di desa!',
        keywords: ['selesai', 'peduli', 'kebersamaan', 'bersatu', 'persatuan', 'gotong royong'],
        sampleAnswer: 'Saat warga berbeda suku dan agama bekerja sama tanpa membeda-bedakan asal-usul, masalah banjir cepat selesai dan tumbuh rasa saling peduli, saling percaya, serta kebersamaan. Rasa kebersamaan itulah yang mencegah perselisihan dan memperkuat persatuan di lingkungan desa.',
        explanation: 'Rubrik (Maks 6): Menghubungkan gotong royong lintas keberagaman dengan selesainya masalah banjir serta tumbuhnya rasa persatuan.'
      },
      {
        id: 'pp_15',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 11,
        visual: 'pancasila_papan_pengumuman',
        prompt: '15. Perhatikan papan pengumuman kegiatan RT 01 / RW 01 pada Gambar 3! Bayangkan kamu adalah perwakilan murid kelas IV yang diminta Pak Ketua RT membantu menyusun rencana aturan kegiatan. Buatlah rancangan solusi lengkap yang mengatur:\n(1) penyesuaian jadwal kerja bakti agar warga yang beribadah ke gereja tetap dapat ikut serta secara adil,\n(2) bahasa yang digunakan saat musyawarah, dan\n(3) aturan penyajian makanan bersama agar seluruh warga dari berbagai suku dan agama merasa dihargai!',
        keywords: ['jadwal', 'ibadah', 'gereja', 'bahasa indonesia', 'persatuan', 'halal', 'makanan'],
        sampleAnswer: '(1) Jadwal: Kerja bakti dimajukan pukul 06.30–07.30 atau dibagi dua kelompok (kelompok pagi pukul 07.00 dan kelompok setelah ibadah pukul 09.30 saat persiapan pentas seni) sehingga warga Kristen dapat beribadah dengan tenang dan tetap ikut berpartisipasi.\n(2) Bahasa: Menggunakan Bahasa Indonesia sebagai bahasa persatuan saat rapat dan kegiatan bersama agar semua suku saling memahami.\n(3) Makanan: Menyajikan aneka kuliner daerah secara prasmanan/berlabel dan memastikan seluruh hidangan halal serta bersih agar semua agama dan suku dapat menikmati dengan nyaman.',
        explanation: 'Rubrik HOTS (Maks 11): Solusi jadwal adil (4) + Bahasa Indonesia sebagai bahasa persatuan (3) + Aturan makanan inklusif & halal (4).'
      }
    ]
  },
  {
    id: 'senirupa',
    name: 'Seni Rupa',
    icon: '🎨',
    source: 'SDN PAMUNGA (Soal dan Kisi-kisi Seni Rupa Kls 4 Smt 1)',
    description: 'Unsur seni rupa (titik, garis, warna primer & sekunder, tekstur), karya 2 dimensi & 3 dimensi, alat bahan berkarya, kolase, serta proyek karya bahan bekas.',
    materialHTML: `
      <h4>1. Unsur-Unsur Seni Rupa</h4>
      <ul>
        <li><strong>Titik &amp; Garis:</strong> Garis terbentuk dari rangkaian titik yang memanjang.</li>
        <li><strong>Warna Primer (warna pokok):</strong> Merah, Kuning, dan Biru.</li>
        <li><strong>Warna Sekunder (campuran dua warna primer):</strong>
          <br/>• Merah + Kuning = <strong>Oranye / Jingga</strong>
          <br/>• Kuning + Biru = <strong>Hijau</strong>
          <br/>• Merah + Biru = <strong>Ungu</strong>
        </li>
        <li><strong>Tekstur:</strong> Sifat permukaan benda yang dapat dirasakan indra peraba (kasar: batu, kulit pohon, amplas; halus: kaca, cermin).</li>
      </ul>
      <h4>2. Karya Seni Rupa 2 Dimensi &amp; 3 Dimensi</h4>
      <ul>
        <li><strong>Karya 2 Dimensi:</strong> Hanya memiliki ukuran panjang dan lebar (lukisan, gambar, poster).</li>
        <li><strong>Karya 3 Dimensi:</strong> Memiliki panjang, lebar, tinggi, volume/isi, dan dapat dilihat dari berbagai arah (patung, vas bunga, keramik).</li>
      </ul>
      <div class="material-highlight">
        <strong>3. Alat Berkarya &amp; Kolase:</strong><br/>
        • Mewarnai dengan cat air (teknik basah) menggunakan <strong>kuas</strong>.<br/>
        • <strong>Kolase</strong> dibuat dengan menempelkan bahan-bahan bertekstur berbeda (daun kering, batu kecil, potongan kayu, kertas) sehingga karya menjadi indah dan kaya variasi.
      </div>
    `,
    questions: [
      {
        id: 'sr_1',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '1. Unsur seni rupa yang terbentuk dari rangkaian titik yang memanjang disebut ....',
        options: ['Warna', 'Garis', 'Tekstur', 'Ruang'],
        answer: 1,
        explanation: 'Garis merupakan unsur seni rupa yang terbentuk dari rangkaian titik yang memanjang.'
      },
      {
        id: 'sr_2',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '2. Warna merah, kuning, dan biru termasuk kelompok warna ....',
        options: ['Sekunder', 'Tersier', 'Primer', 'Netral'],
        answer: 2,
        explanation: 'Warna primer (warna dasar) terdiri atas merah, kuning, dan biru.'
      },
      {
        id: 'sr_3',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '3. Karya seni rupa yang memiliki ukuran panjang dan lebar disebut karya seni ....',
        options: ['Dua dimensi', 'Tiga dimensi', 'Empat dimensi', 'Ruang'],
        answer: 0,
        explanation: 'Karya dua dimensi hanya memiliki dua ukuran, yaitu panjang dan lebar.'
      },
      {
        id: 'sr_4',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '4. Alat yang digunakan untuk mewarnai gambar dengan cat air adalah ....',
        options: ['Pensil', 'Penghapus', 'Penggaris', 'Kuas'],
        answer: 3,
        explanation: 'Kuas digunakan untuk mengoleskan cat air pada media gambar.'
      },
      {
        id: 'sr_5',
        type: 'short',
        solo: 'Unistructural',
        weight: 2,
        prompt: '5. Sifat permukaan suatu benda yang dapat dirasakan melalui indra peraba disebut ....',
        acceptedAnswers: ['tekstur'],
        sampleAnswer: 'Tekstur',
        explanation: 'Tekstur adalah sifat permukaan suatu benda (halus atau kasar) yang dapat diraba.'
      },
      {
        id: 'sr_6',
        type: 'short',
        solo: 'Unistructural',
        weight: 2,
        prompt: '6. Campuran warna merah dan kuning menghasilkan warna ....',
        acceptedAnswers: ['oranye', 'jingga', 'oranye/jingga', 'orange'],
        sampleAnswer: 'Oranye / Jingga',
        explanation: 'Campuran warna primer merah dan kuning menghasilkan warna sekunder oranye (jingga).'
      },
      {
        id: 'sr_7',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '7. Berikut ini yang termasuk unsur-unsur seni rupa adalah .... (Jawaban benar dapat lebih dari satu)',
        options: ['Titik', 'Garis', 'Warna', 'Irama musik', 'Tekstur'],
        answer: [0, 1, 2, 4],
        explanation: 'Titik, garis, warna, dan tekstur merupakan unsur-unsur seni rupa (A, B, C, E).'
      },
      {
        id: 'sr_8',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '8. Benda berikut yang termasuk karya seni rupa tiga dimensi adalah .... (Jawaban benar dapat lebih dari satu)',
        options: ['Patung', 'Lukisan', 'Vas bunga', 'Keramik', 'Poster'],
        answer: [0, 2, 3],
        explanation: 'Patung, vas bunga, dan keramik memiliki volume/isi sehingga termasuk karya tiga dimensi (A, C, D).'
      },
      {
        id: 'sr_9',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '9. Alat dan bahan yang dapat digunakan untuk membuat gambar adalah .... (Jawaban benar dapat lebih dari satu)',
        options: ['Pensil', 'Kertas gambar', 'Krayon', 'Penghapus', 'Piring'],
        answer: [0, 1, 2, 3],
        explanation: 'Pensil, kertas gambar, krayon, dan penghapus merupakan alat atau bahan menggambar (A, B, C, D).'
      },
      {
        id: 'sr_10',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '10. Berikut ini yang termasuk warna sekunder adalah .... (Jawaban benar dapat lebih dari satu)',
        options: ['Hijau', 'Ungu', 'Oranye', 'Merah', 'Biru'],
        answer: [0, 1, 2],
        explanation: 'Hijau, ungu, dan oranye merupakan warna sekunder hasil pencampuran dua warna primer (A, B, C).'
      },
      {
        id: 'sr_11',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '11. Contoh benda yang memiliki tekstur kasar adalah .... (Jawaban benar dapat lebih dari satu)',
        options: ['Batu', 'Kulit pohon', 'Kaca halus', 'Amplas', 'Cermin'],
        answer: [0, 1, 3],
        explanation: 'Batu, kulit pohon, dan amplas memiliki permukaan yang kasar (A, B, D).'
      },
      {
        id: 'sr_12',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 4,
        prompt: '12. Sebutkan tiga contoh alat yang dapat digunakan untuk membuat karya seni rupa!',
        fields: [
          { label: 'Alat 1:', accepted: ['pensil', 'kuas', 'krayon', 'spidol', 'penggaris', 'penghapus', 'gunting', 'cat air', 'pensil warna'], sample: 'Pensil' },
          { label: 'Alat 2:', accepted: ['pensil', 'kuas', 'krayon', 'spidol', 'penggaris', 'penghapus', 'gunting', 'cat air', 'pensil warna'], sample: 'Kuas' },
          { label: 'Alat 3:', accepted: ['pensil', 'kuas', 'krayon', 'spidol', 'penggaris', 'penghapus', 'gunting', 'cat air', 'pensil warna'], sample: 'Krayon' }
        ],
        explanation: 'Contoh alat berkarya seni rupa antara lain pensil, kuas, krayon, spidol, pensil warna, penghapus, gunting, dan penggaris.'
      },
      {
        id: 'sr_13',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 4,
        prompt: '13. Sebutkan tiga contoh karya seni rupa dua dimensi!',
        fields: [
          { label: 'Contoh 1:', accepted: ['lukisan', 'gambar', 'poster', 'batik', 'kaligrafi', 'foto', 'mozaik', 'kolase'], sample: 'Lukisan' },
          { label: 'Contoh 2:', accepted: ['lukisan', 'gambar', 'poster', 'batik', 'kaligrafi', 'foto', 'mozaik', 'kolase'], sample: 'Gambar' },
          { label: 'Contoh 3:', accepted: ['lukisan', 'gambar', 'poster', 'batik', 'kaligrafi', 'foto', 'mozaik', 'kolase'], sample: 'Poster' }
        ],
        explanation: 'Contoh karya seni rupa dua dimensi: lukisan, gambar, poster, batik, kaligrafi, dan foto.'
      },
      {
        id: 'sr_14',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 4,
        prompt: '14. Sebutkan tiga warna primer!',
        fields: [
          { label: 'Warna Primer 1:', accepted: ['merah'], sample: 'Merah' },
          { label: 'Warna Primer 2:', accepted: ['kuning'], sample: 'Kuning' },
          { label: 'Warna Primer 3:', accepted: ['biru'], sample: 'Biru' }
        ],
        explanation: 'Tiga warna primer adalah merah, kuning, dan biru.'
      },
      {
        id: 'sr_15',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '15. Perhatikan sebuah gambar pemandangan yang terdiri atas gunung, sawah, matahari, dan pepohonan.\nJelaskan bagaimana penggunaan garis, bentuk, dan warna dapat membuat gambar pemandangan tersebut terlihat indah dan menarik!',
        keywords: ['garis', 'bentuk', 'warna', 'indah', 'menarik', 'nyata'],
        sampleAnswer: 'Garis digunakan untuk membentuk sketsa objek gunung, sawah, matahari, dan pepohonan. Bentuk digunakan untuk menggambarkan wujud setiap objek alam dengan proporsional. Warna digunakan untuk memberi kesan keindahan, kecerahan, dan suasana alam yang hidup. Ketiga unsur tersebut saling mendukung sehingga gambar tampak nyata dan menarik.',
        explanation: 'Pedoman (Maks 6): Menghubungkan fungsi garis, bentuk, dan warna dalam menciptakan gambar pemandangan yang menarik.'
      },
      {
        id: 'sr_16',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '16. Rina membuat gambar bunga menggunakan warna merah, kuning, dan hijau. Namun, gambar tersebut terlihat kurang menarik karena semua bagian diberi warna yang sama.\nMenurut pendapatmu, bagaimana sebaiknya Rina menggunakan warna agar gambarnya terlihat lebih indah? Jelaskan alasanmu!',
        keywords: ['variasi', 'perpaduan', 'berbeda', 'bunga', 'daun', 'hidup'],
        sampleAnswer: 'Rina sebaiknya menggunakan variasi dan perpaduan warna yang berbeda pada setiap bagian, misalnya warna merah atau kuning untuk kelopak bunga, hijau untuk daun dan batang, serta warna latar yang serasi. Perbedaan warna membuat setiap objek terlihat jelas, lebih hidup, dan menarik.',
        explanation: 'Pedoman (Maks 6): Menguraikan variasi perpaduan warna pada bagian bunga, daun, dan batang beserta alasannya.'
      },
      {
        id: 'sr_17',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '17. Budi membuat patung sederhana dari plastisin. Ia membentuk plastisin menjadi kepala, badan, tangan, dan kaki.\nJelaskan mengapa karya Budi termasuk karya seni rupa tiga dimensi! Sebutkan ciri-ciri yang mendukung jawabanmu!',
        keywords: ['tiga dimensi', 'panjang', 'lebar', 'tinggi', 'volume', 'arah'],
        sampleAnswer: 'Patung plastisin karya Budi termasuk karya seni rupa tiga dimensi karena memiliki ukuran panjang, lebar, dan tinggi serta memiliki volume atau isi. Selain itu, patung tersebut dapat dilihat dari berbagai arah (depan, samping, belakang) dan bentuknya dapat disentuh secara nyata.',
        explanation: 'Pedoman (Maks 6): Menyebut ciri tiga dimensi (panjang, lebar, tinggi, bervolume, dilihat dari berbagai arah).'
      },
      {
        id: 'sr_18',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '18. Di lingkungan sekolah terdapat berbagai benda dengan tekstur berbeda, seperti batu, daun, kayu, dan kaca.\nJelaskan bagaimana perbedaan tekstur benda-benda tersebut dapat dimanfaatkan untuk membuat sebuah karya seni kolase yang menarik!',
        keywords: ['batu', 'daun', 'kayu', 'tempel', 'tekstur', 'kolase'],
        sampleAnswer: 'Benda-benda bertekstur berbeda dapat disusun dan ditempelkan pada pola gambar untuk menciptakan kolase yang kaya variasi. Misalnya batu kecil memberi tekstur kasar, daun kering memberi tekstur alami, dan potongan kayu memberi kesan kokoh sehingga kolase tampak unik dan bernilai seni.',
        explanation: 'Pedoman (Maks 6): Menghubungkan pemanfaatan perbedaan tekstur batu, daun, dan kayu dalam teknik tempel kolase.'
      },
      {
        id: 'sr_19',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 16,
        prompt: '19. HOTS – Merancang Karya Seni\nSekolah akan mengadakan kegiatan pameran seni rupa. Kamu diminta membuat karya seni yang bertema "Keindahan Lingkungan Sekolah".\nBuatlah rancangan karya seni rupa dengan ketentuan berikut:\na. Tentukan jenis karya yang akan dibuat (dua dimensi atau tiga dimensi).\nb. Tentukan tema dan objek yang akan ditampilkan.\nc. Sebutkan alat dan bahan yang akan digunakan.\nd. Jelaskan unsur seni rupa yang akan digunakan.\ne. Jelaskan cara membuat karya tersebut agar menarik dan memiliki pesan untuk menjaga lingkungan sekolah.',
        keywords: ['dimensi', 'tema', 'alat', 'bahan', 'garis', 'warna', 'lingkungan'],
        sampleAnswer: 'a. Jenis karya: Karya seni rupa dua dimensi (poster/lukisan).\nb. Tema dan objek: Keindahan Lingkungan Sekolah dengan objek taman sekolah, pepohonan rindang, bunga berwarna-warni, dan tempat sampah terpilah.\nc. Alat dan bahan: Kertas gambar A3, pensil, penghapus, penggaris, spidol, dan krayon/cat air.\nd. Unsur seni rupa: Titik, garis, bentuk, warna (primer dan sekunder), serta tekstur.\ne. Cara membuat: Membuat sketsa pemandangan sekolah yang bersih terlebih dahulu, menebalkan garis, mewarnai dengan gradasi warna cerah agar menarik, lalu menambahkan tulisan ajakan "Jaga Kebersihan dan Keindahan Sekolah Kita!".',
        explanation: 'Rubrik HOTS (Maks 16): Kreativitas ide (4), kesesuaian tema (3), alat & bahan (3), unsur rupa (3), proses & pesan karya (3).'
      },
      {
        id: 'sr_20',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 16,
        prompt: '20. PROYEK KREATIF – Menciptakan Karya dari Bahan Bekas\nBuatlah sebuah karya seni rupa sederhana dengan memanfaatkan bahan bekas yang ada di lingkungan sekitar.\nKetentuan proyek:\na. Gunakan minimal tiga jenis bahan bekas.\nb. Buatlah karya yang memiliki fungsi atau nilai keindahan.\nc. Terapkan unsur garis, bentuk, warna, atau tekstur dalam karya.\nd. Berikan nama atau judul pada karya yang dibuat.\ne. Tuliskan penjelasan singkat mengenai ide, proses pembuatan, dan manfaat karya tersebut.',
        keywords: ['botol', 'kardus', 'kertas', 'judul', 'proses', 'manfaat', 'sampah'],
        sampleAnswer: 'Judul Karya: Tempat Pensil Kreatif.\nBahan bekas (3 jenis): Botol plastik bekas, kardus bekas, dan kertas kado/majalah bekas (alat: gunting, lem, cat warna).\nIde & Proses: Memotong bagian atas botol plastik, melapisi bagian luar dengan potongan kardus dan kertas bekas bermotif garis serta warna cerah, lalu menambahkan hiasan bertekstur.\nManfaat: Mengurangi sampah plastik dan kertas di lingkungan sekitar sekaligus menghasilkan tempat alat tulis yang rapi dan indah.',
        explanation: 'Rubrik Proyek (Maks 16): Kreativitas ide (4), kesesuaian ketentuan 3 bahan bekas (3), alat & bahan (3), unsur rupa (3), penjelasan proses & manfaat (3).'
      }
    ]
  },
  {
    id: 'bing',
    name: 'Bahasa Inggris',
    icon: '🇬🇧',
    source: 'SOAL VIK BIG (Bahasa Inggris Kelas IV)',
    description: 'Greetings & Introduction, Numbers (1–10), Things in the Classroom, Colors, Animals, Family Members, and Daily Activities.',
    materialHTML: `
      <h4>1. Greetings &amp; Introduction (Salam &amp; Perkenalan)</h4>
      <ul>
        <li><strong>Good morning:</strong> Selamat pagi (saat bertemu guru/teman di pagi hari).</li>
        <li><strong>Hello! / My name is ...:</strong> Menyapa dan memperkenalkan nama kepada teman baru.</li>
        <li><strong>Good night:</strong> Selamat tidur / selamat malam (saat hendak tidur).</li>
      </ul>
      <h4>2. Things in the Classroom, Numbers &amp; Colors</h4>
      <ul>
        <li><strong>Chair:</strong> kursi • <strong>Table:</strong> meja • <strong>Blackboard:</strong> papan tulis hitam • <strong>Book:</strong> buku • <strong>Bag:</strong> tas • <strong>Pencil:</strong> pensil.</li>
        <li><strong>Numbers &amp; Colors:</strong> <em>Three red apples</em> (3 apel merah), <em>Two yellow bananas</em> (2 pisang kuning), <em>Four green leaves</em> (4 daun hijau), <em>Seven pencils</em> (7 pensil).</li>
      </ul>
      <div class="material-highlight">
        <strong>3. Family Members &amp; Daily Activities:</strong><br/>
        • <strong>Father</strong> (ayah), <strong>Mother</strong> (ibu), <strong>Brother</strong> (saudara laki-laki), <strong>Sister</strong> (saudara perempuan), <strong>Son</strong> (anak laki-laki), <strong>Daughter</strong> (anak perempuan).<br/>
        • <strong>Urutan kegiatan pagi:</strong> <em>Wake up</em> (bangun tidur) → <em>Brush teeth</em> (menggosok gigi) → <em>Have breakfast</em> (sarapan) → <em>Go to school</em> (pergi ke sekolah).
      </div>
    `,
    questions: [
      {
        id: 'en_1',
        type: 'pg',
        solo: 'Unistructural',
        weight: 4,
        prompt: '1. (Greeting – Salam)\nRina meets her teacher in the morning. What should Rina say?',
        options: ['Good night.', 'Good morning.', 'Goodbye.', 'See you.'],
        answer: 1,
        explanation: 'Bertemu di pagi hari (in the morning) menggunakan salam "Good morning."'
      },
      {
        id: 'en_2',
        type: 'pg',
        solo: 'Unistructural',
        weight: 4,
        passage: 'Guru membacakan kalimat berikut:\n"There are seven pencils on the table."',
        prompt: '2. (Numbers – Angka)\nHow many pencils are there?',
        options: ['Five', 'Six', 'Seven', 'Eight'],
        answer: 2,
        explanation: 'Kalimat menyebutkan "seven pencils" yang berarti tujuh (Seven) pensil.'
      },
      {
        id: 'en_3',
        type: 'pg',
        solo: 'Unistructural',
        weight: 4,
        visual: 'bing_chair',
        prompt: '3. (Things in the Classroom – Benda di Kelas)\nPerhatikan gambar benda di atas!\nWhat is this?',
        options: ['Table', 'Chair', 'Book', 'Bag'],
        answer: 1,
        explanation: 'Gambar menunjukkan sebuah kursi kayu, dalam bahasa Inggris disebut "Chair".'
      },
      {
        id: 'en_4',
        type: 'pg',
        solo: 'Unistructural',
        weight: 4,
        visual: 'bing_apple',
        prompt: '4. (Colors – Warna)\nPerhatikan gambar di atas!\nWhat color is the apple?',
        options: ['Blue', 'Green', 'Yellow', 'Red'],
        answer: 3,
        explanation: 'Apel pada gambar berwarna merah, dalam bahasa Inggris adalah "Red".'
      },
      {
        id: 'en_5',
        type: 'pg',
        solo: 'Unistructural',
        weight: 4,
        passage: 'Read the description below!\n"It has four legs. It likes eating fish. It says meow."',
        prompt: '5. (Animals – Hewan)\nWhat animal is it?',
        options: ['Dog', 'Cat', 'Bird', 'Rabbit'],
        answer: 1,
        explanation: 'Hewan berkaki empat, suka makan ikan, dan berbunyi "meow" adalah kucing (Cat).'
      },
      {
        id: 'en_6',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 8,
        prompt: '6. (Greeting and Introduction)\nYou meet a new friend at school. Which expressions can you use? (Jawaban benar dapat lebih dari satu)',
        options: ['Hello!', 'Good morning!', 'My name is Rani.', 'Good night!'],
        answer: [0, 1, 2],
        explanation: '"Hello!", "Good morning!", dan "My name is Rani." digunakan saat menyapa dan berkenalan di sekolah (A, B, C).'
      },
      {
        id: 'en_7',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 8,
        visual: 'bing_classroom',
        prompt: '7. (Things in the Classroom)\nPerhatikan gambar ruang kelas di atas!\nWhich things can you find in the classroom? (Jawaban benar dapat lebih dari satu)',
        options: ['Blackboard', 'Chair', 'Bed', 'Book'],
        answer: [0, 1, 3],
        explanation: 'Di ruang kelas terdapat Blackboard (papan tulis), Chair (kursi), dan Book (buku), sedangkan Bed (tempat tidur) ada di kamar tidur.'
      },
      {
        id: 'en_8',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 8,
        passage: 'Read the text below!\n"My name is Andi. I have a small family. My father\'s name is Mr. Budi. My mother\'s name is Mrs. Siti. I have one sister. Her name is Lina."',
        prompt: '8. (Family Members)\nWhich statements are correct according to the text? (Jawaban benar dapat lebih dari satu)',
        options: [
          "Andi's father is Mr. Budi.",
          "Andi's mother is Mrs. Siti.",
          'Andi has two brothers.',
          'Andi has one sister.'
        ],
        answer: [0, 1, 3],
        explanation: 'Sesuai teks: Ayah Andi adalah Mr. Budi, ibu Andi adalah Mrs. Siti, dan Andi memiliki satu saudara perempuan (one sister).'
      },
      {
        id: 'en_9',
        type: 'matching',
        solo: 'Multistructural',
        weight: 6,
        prompt: '9. (Daily Activities)\nMatch the daily activities with the correct time!',
        leftItems: ['Wake up', 'Have lunch', 'Go to bed'],
        rightOptions: [
          "At 12 o'clock",
          "At 9 o'clock at night",
          "At 5 o'clock in the morning"
        ],
        answer: [2, 0, 1],
        explanation: '1. Wake up → C. At 5 o\'clock in the morning; 2. Have lunch → A. At 12 o\'clock; 3. Go to bed → B. At 9 o\'clock at night.'
      },
      {
        id: 'en_10',
        type: 'matching',
        solo: 'Multistructural',
        weight: 6,
        visual: 'bing_numbers_colors',
        prompt: '10. (Numbers and Colors)\nMatch the number and color with the correct description!',
        leftItems: ['Three red apples', 'Two yellow bananas', 'Four green leaves'],
        rightOptions: ['Two – Yellow', 'Four – Green', 'Three – Red'],
        answer: [2, 0, 1],
        explanation: '1. Three red apples → C. Three – Red; 2. Two yellow bananas → A. Two – Yellow; 3. Four green leaves → B. Four – Green.'
      },
      {
        id: 'en_11',
        type: 'short',
        solo: 'Unistructural',
        weight: 7,
        visual: 'bing_bag',
        prompt: '11. (Vocabulary – Benda di Kelas)\nPerhatikan gambar di atas!\nThe English word for the object above is __________.',
        acceptedAnswers: ['bag', 'a bag', 'school bag', 'blue bag'],
        sampleAnswer: 'Bag',
        explanation: 'Gambar menunjukkan tas sekolah, bahasa Inggrisnya adalah "Bag".'
      },
      {
        id: 'en_12',
        type: 'short',
        solo: 'Unistructural',
        weight: 7,
        prompt: '12. (Daily Activities)\nComplete the sentence with the correct word!\n"I brush my teeth in the __________."\n(Kata petunjuk: morning / afternoon / night)',
        acceptedAnswers: ['morning', 'night'],
        sampleAnswer: 'Morning',
        explanation: 'Menggosok gigi biasa dilakukan pada pagi hari (morning) atau malam sebelum tidur (night). Kunci utama: Morning.'
      },
      {
        id: 'en_13',
        type: 'essay',
        solo: 'Relational',
        weight: 10,
        prompt: '13. (Introduction – Perkenalan Diri)\nIntroduce yourself in English by writing four simple sentences!\nTuliskan:\n- Your name.\n- Your age.\n- Your school.\n- Your hobby.',
        keywords: ['my name', 'years old', 'school', 'hobby'],
        sampleAnswer: 'My name is Rani.\nI am ten years old.\nI study at SDN SP 3 Prode.\nMy hobby is reading.',
        explanation: 'Rubrik (Maks 10): Menuliskan nama (2,5), usia (2,5), nama sekolah (2,5), dan hobi (2,5) dalam kalimat bahasa Inggris sederhana.'
      },
      {
        id: 'en_14',
        type: 'essay',
        solo: 'Relational',
        weight: 10,
        visual: 'bing_family',
        prompt: '14. (My Family – Keluargaku)\nPerhatikan gambar keluarga di atas!\nWrite four simple sentences about your family in English!\nContoh informasi yang dapat ditulis: Father, Mother, Brother or sister, Family members.',
        keywords: ['family', 'father', 'mother', 'sister', 'brother'],
        sampleAnswer: "I have a happy family.\nMy father's name is Budi.\nMy mother's name is Siti.\nI have one sister.",
        explanation: 'Rubrik (Maks 10): Empat kalimat sederhana tentang anggota keluarga (ayah, ibu, saudara, dan keluarga).'
      },
      {
        id: 'en_15',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 10,
        visual: 'bing_daily_activities',
        prompt: '15. (Daily Activities – Kegiatan Sehari-hari)\nPerhatikan urutan gambar kegiatan sehari-hari di atas (1. Wake up, 2. Brush teeth, 3. Have breakfast, 4. Go to school)!\nWrite a simple story in English based on the pictures above. Use at least four sentences in the correct order!',
        keywords: ['wake up', 'brush', 'breakfast', 'school'],
        sampleAnswer: 'I wake up in the morning.\nI brush my teeth.\nI have breakfast.\nI go to school.',
        explanation: 'Rubrik (Maks 10): Urutan kegiatan sesuai gambar (4), kosakata tepat (3), kalimat sederhana tepat (2), cerita runtut (1).'
      }
    ]
  },
  {
    id: 'mulok',
    name: 'Muatan Lokal (Budaya Samawa)',
    icon: '🏛️',
    source: 'SOAL SAS GANJIL MULOK KELAS IV 2026/2027',
    description: 'Sejarah Tana Samawa & Tau Samawa, berdirinya Kesultanan Sumbawa, kerajaan-kerajaan kecil, serta 5 adat sopan santun Tau Samawa.',
    materialHTML: `
      <h4>1. Mengenal Tau Samawa &amp; Tana Samawa</h4>
      <ul>
        <li>Masyarakat asli Sumbawa disebut <strong>Tau Samawa</strong>, sedangkan tanah tempat tinggalnya disebut <strong>Tana Samawa</strong>.</li>
        <li>Kata <em>Samawa</em> dikaitkan dengan kata <em>mawa</em> (barang bawaan) serta makna tempat yang aman, tenteram, dan makmur.</li>
      </ul>
      <h4>2. Sejarah Kesultanan Sumbawa</h4>
      <ul>
        <li>Sebelum Kesultanan Sumbawa berdiri, terdapat banyak kerajaan kecil seperti <strong>Utan, Taliwang, Seran, Jereweh, Ropang, Moyo, Empang, Plampang, dan Lape</strong>.</li>
        <li>Kesultanan Sumbawa resmi berdiri pada tanggal <strong>30 November 1648</strong>, menyatukan wilayah dari Empang dan Tarano di timur hingga Jereweh dan Sekongkang di barat.</li>
      </ul>
      <div class="material-highlight">
        <strong>3. Lima Adat Sopan Santun Tau Samawa:</strong><br/>
        1. <strong>Saling sakiki</strong> = saling berbagi (contoh: berbagi bekal makanan atau meminjamkan alat tulis).<br/>
        2. <strong>Saling satingi</strong> = saling menghormati (contoh: menghormati orang tua, guru, dan pendapat orang lain).<br/>
        3. <strong>Saling pendi'</strong> = saling mengasihi / menyayangi teman.<br/>
        4. <strong>Saling beme</strong> = saling membimbing / membantu teman memahami pelajaran.<br/>
        5. <strong>Saling satotang</strong> = saling mengingatkan dalam kebaikan (contoh: mengingatkan teman membuang sampah di tempatnya).
      </div>
    `,
    questions: [
      {
        id: 'ml_1',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        visual: 'mulok_dalam_loka',
        passage: `Sumbawa merupakan salah satu pulau yang berada di Provinsi Nusa Tenggara Barat. Masyarakat asli Sumbawa dikenal dengan sebutan Tau Samawa, sedangkan tanah tempat tinggalnya disebut Tana Samawa.\nSebelum terbentuknya Kesultanan Sumbawa, terdapat banyak kerajaan kecil di berbagai wilayah. Di antaranya Kerajaan Utan, Taliwang, Seran, Jereweh, Ropang, Moyo, Empang, Plampang, dan Lape. Kesultanan Sumbawa resmi berdiri pada tanggal 30 November 1648.\nTau Samawa memiliki adat sopan santun yang menjadi pedoman dalam kehidupan sehari-hari: saling sakiki (saling berbagi), saling satingi (saling menghormati), saling pendi' (saling mengasihi), saling beme (saling membimbing), dan saling satotang (saling mengingatkan).`,
        prompt: '1. Perhatikan gambar di atas!\nBerdasarkan teks bacaan, masyarakat Sumbawa dikenal dengan sebutan ....',
        options: ['Tau Sasak', 'Tau Samawa', 'Tau Mbojo', 'Tau Bali'],
        answer: 1,
        explanation: 'Masyarakat asli Sumbawa dikenal dengan sebutan Tau Samawa.'
      },
      {
        id: 'ml_2',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        visual: 'mulok_dalam_loka',
        prompt: '2. Perhatikan gambar Istana Dalam Loka di atas!\nKesultanan Sumbawa resmi berdiri pada tanggal ....',
        options: ['17 Agustus 1945', '22 Januari 1959', '30 November 1648', '10 November 1945'],
        answer: 2,
        explanation: 'Berdasarkan bacaan, Kesultanan Sumbawa resmi berdiri pada tanggal 30 November 1648.'
      },
      {
        id: 'ml_3',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '3. Masyarakat asli Sumbawa dikenal dengan sebutan ....',
        options: ['Tau Sasak', 'Tau Samawa', 'Tau Mbojo', 'Tau Bali'],
        answer: 1,
        explanation: 'Sebutan untuk masyarakat asli Sumbawa adalah Tau Samawa.'
      },
      {
        id: 'ml_4',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '4. Berdasarkan bacaan, nama Samawa digunakan untuk menyebut ....',
        options: [
          'Masyarakat dan tanah asalnya',
          'Nama gunung di Sumbawa',
          'Nama kerajaan di Jawa',
          'Nama pulau di Bali'
        ],
        answer: 0,
        explanation: 'Nama Samawa digunakan untuk menyebut masyarakatnya (Tau Samawa) dan tanah tempat tinggalnya (Tana Samawa).'
      },
      {
        id: 'ml_5',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        visual: 'mulok_berbagi_kelas',
        prompt: '5. Perhatikan kegiatan anak-anak pada gambar di atas!\nPerilaku yang menunjukkan penerapan adat saling sakiki adalah .... (Pilih lebih dari satu jawaban yang benar)',
        options: [
          'Berbagi makanan dengan teman.',
          'Meminjamkan alat tulis kepada teman.',
          'Mengejek teman yang berbeda pendapat.',
          'Menyimpan semua makanan untuk diri sendiri.'
        ],
        answer: [0, 1],
        explanation: 'Saling sakiki berarti saling berbagi, contohnya berbagi makanan dan meminjamkan alat tulis kepada teman (A dan B).'
      },
      {
        id: 'ml_6',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        visual: 'mulok_salim_orangtua',
        prompt: '6. Amatilah gambar di atas!\nPerilaku yang menunjukkan adat saling satingi adalah .... (Pilih lebih dari satu jawaban yang benar)',
        options: [
          'Menghormati orang tua.',
          'Mendengarkan guru ketika menjelaskan.',
          'Memotong pembicaraan teman.',
          'Menghargai pendapat orang lain.'
        ],
        answer: [0, 1, 3],
        explanation: 'Saling satingi artinya saling menghormati, seperti menghormati orang tua, mendengarkan guru, dan menghargai pendapat orang lain (A, B, D).'
      },
      {
        id: 'ml_7',
        type: 'pgk',
        solo: 'Multistructural',
        weight: 4,
        prompt: '7. Perhatikan nama-nama daerah berikut!\nManakah yang termasuk wilayah kerajaan sebelum masa Kesultanan Sumbawa? (Pilih semua jawaban yang benar)',
        options: ['Utan', 'Taliwang', 'Jereweh', 'Yogyakarta', 'Ropang'],
        answer: [0, 1, 2, 4],
        explanation: 'Kerajaan kecil sebelum Kesultanan Sumbawa antara lain Utan, Taliwang, Seran, Jereweh, Ropang, Moyo, Empang, Plampang, dan Lape (A, B, C, E).'
      },
      {
        id: 'ml_8',
        type: 'pg',
        solo: 'Multistructural',
        weight: 3,
        passage: `Perhatikan perilaku berikut!\n1. Berbagi makanan dengan teman.\n2. Menghormati orang tua.\n3. Menyayangi teman yang sedang kesusahan.\n4. Mengejek teman yang melakukan kesalahan.\n5. Membantu teman memahami pelajaran.`,
        prompt: '8. Perilaku yang mencerminkan adat sopan santun Tau Samawa adalah ....',
        options: ['1, 2, dan 3', '1, 2, dan 5', '2, 3, dan 5', '1, 2, 3, dan 5'],
        answer: 3,
        explanation: 'Nomor 1 (saling sakiki), 2 (saling satingi), 3 (saling pendi\'), dan 5 (saling beme) adalah adat sopan santun Tau Samawa. Nomor 4 adalah perilaku tercela.'
      },
      {
        id: 'ml_9',
        type: 'short',
        solo: 'Unistructural',
        weight: 3,
        visual: 'mulok_buang_sampah',
        prompt: '9. Perhatikan gambar di atas!\nRina melihat temannya membuang sampah sembarangan. Rina mengingatkan temannya agar membuang sampah ke tempat sampah.\nPerilaku Rina merupakan contoh penerapan adat ....',
        acceptedAnswers: ['saling satotang', 'satotang'],
        sampleAnswer: 'Saling satotang',
        explanation: 'Saling mengingatkan dalam kebaikan dalam budaya Tau Samawa disebut saling satotang.'
      },
      {
        id: 'ml_10',
        type: 'multi_short',
        solo: 'Multistructural',
        weight: 5,
        prompt: '10. Lengkapilah arti lima adat sopan santun Tau Samawa berikut!',
        fields: [
          { label: 'a. Saling sakiki artinya saling ....', accepted: ['berbagi'], sample: 'berbagi' },
          { label: 'b. Saling satingi artinya saling ....', accepted: ['menghormati', 'menghargai'], sample: 'menghormati' },
          { label: "c. Saling pendi' artinya saling ....", accepted: ['mengasihi', 'menyayangi'], sample: 'mengasihi' },
          { label: 'd. Saling beme artinya saling ....', accepted: ['membimbing', 'menuntun'], sample: 'membimbing' },
          { label: 'e. Saling satotang artinya saling ....', accepted: ['mengingatkan'], sample: 'mengingatkan' }
        ],
        explanation: 'Saling sakiki = saling berbagi; saling satingi = saling menghormati; saling pendi\' = saling mengasihi; saling beme = saling membimbing; saling satotang = saling mengingatkan.'
      },
      {
        id: 'ml_11',
        type: 'pg',
        solo: 'Unistructural',
        weight: 2,
        prompt: '11. Berikut ini yang merupakan salah satu kerajaan sebelum masa Kesultanan Sumbawa adalah ....',
        options: ['Kerajaan Majapahit', 'Kerajaan Taliwang', 'Kerajaan Demak', 'Kerajaan Sriwijaya'],
        answer: 1,
        explanation: 'Kerajaan Taliwang merupakan salah satu kerajaan kecil di wilayah Sumbawa sebelum berdirinya Kesultanan Sumbawa.'
      },
      {
        id: 'ml_12',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        passage: `Bacalah cerita berikut!\nDina mempunyai dua buah roti. Ketika melihat temannya tidak membawa bekal, Dina memberikan satu rotinya kepada teman tersebut.`,
        prompt: '12. Menurut pendapatmu:\na. Adat sopan santun apakah yang diterapkan Dina?\nb. Mengapa perilaku tersebut penting dilakukan dalam kehidupan sehari-hari?',
        keywords: ['saling sakiki', 'berbagi', 'rukun', 'peduli', 'membantu'],
        sampleAnswer: 'a. Dina menerapkan adat sopan santun "saling sakiki" (saling berbagi).\nb. Perilaku saling berbagi sangat penting dilakukan karena dapat meringankan kesulitan teman, menumbuhkan rasa peduli, serta mempererat kerukunan dan persahabatan di sekolah.',
        explanation: 'Dina menerapkan adat saling sakiki (berbagi) yang bermanfaat menumbuhkan empati dan kerukunan.'
      },
      {
        id: 'ml_13',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '13. Pada zaman dahulu, sebelum terbentuknya Kesultanan Sumbawa, terdapat beberapa kerajaan kecil, seperti Utan, Taliwang, Seran, Jereweh, Ropang, Moyo, Empang, Plampang, dan Lape.\nJelaskan perbedaan keadaan wilayah Sumbawa sebelum dan sesudah masa Kesultanan Sumbawa berdasarkan bacaan!',
        keywords: ['kerajaan kecil', 'bersatu', 'kesultanan', 'empang', 'jereweh', '30 november 1648'],
        sampleAnswer: 'Sebelum masa Kesultanan Sumbawa, wilayah Sumbawa terbagi menjadi banyak kerajaan kecil yang berdiri sendiri seperti Utan, Taliwang, Seran, Jereweh, Ropang, Moyo, Empang, Plampang, dan Lape. Sesudah Kesultanan Sumbawa resmi berdiri pada 30 November 1648, wilayah-wilayah tersebut bersatu di bawah Kesultanan Sumbawa yang membentang dari Empang dan Tarano di timur hingga Jereweh dan Sekongkang di barat.',
        explanation: 'Perbedaannya terletak pada persatuan wilayah: semula berupa kerajaan-kerajaan kecil terpisah, lalu bersatu dalam Kesultanan Sumbawa pada 30 November 1648.'
      },
      {
        id: 'ml_14',
        type: 'essay',
        solo: 'Relational',
        weight: 6,
        prompt: '14. Di sekolah, Budi melihat temannya kesulitan mengerjakan tugas. Sementara itu, teman lainnya justru mengejek dan tidak mau membantu.\nAnalisislah perilaku tersebut berdasarkan adat sopan santun Tau Samawa! Sebutkan tiga adat yang seharusnya diterapkan dalam kejadian tersebut beserta alasannya!',
        keywords: ['saling beme', 'saling pendi', 'saling satingi', 'saling satotang', 'mengejek'],
        sampleAnswer: 'Perilaku teman yang mengejek bertentangan dengan adat sopan santun Tau Samawa. Tiga adat yang seharusnya diterapkan:\n1. Saling beme (saling membimbing): membantu dan membimbing teman yang kesulitan memahami tugas.\n2. Saling pendi\' (saling mengasihi): menyayangi teman yang sedang kesusahan dan tidak mengejeknya.\n3. Saling satotang (saling mengingatkan): mengingatkan teman-teman lain agar berhenti mengejek dan bersikap baik.',
        explanation: 'Tiga adat yang relevan: saling beme (membimbing belajar), saling pendi\' (mengasihi teman), dan saling satotang (mengingatkan agar tidak mengejek).'
      },
      {
        id: 'ml_15',
        type: 'essay',
        solo: 'Extended Abstract',
        weight: 10,
        prompt: '15. Kamu adalah seorang siswa yang ingin melestarikan adat sopan santun Tau Samawa di lingkungan sekolah.\nBuatlah sebuah rancangan kegiatan sederhana dengan tema:\n"Ayo Terapkan Adat Sopan Santun Tau Samawa di Sekolah!"\nRancangan kegiatanmu harus memuat:\n- Judul kegiatan.\n- Tujuan kegiatan.\n- Lima contoh perilaku yang mencerminkan saling sakiki, saling satingi, saling pendi\', saling beme, dan saling satotang.\n- Manfaat kegiatan bagi teman-teman di sekolah.',
        keywords: ['judul', 'tujuan', 'sakiki', 'satingi', 'pendi', 'beme', 'satotang', 'manfaat'],
        sampleAnswer: 'Judul Kegiatan: Pekan Budaya & Sopan Santun Tau Samawa Kelas IV SDN SP 3 Prode.\nTujuan Kegiatan: Membiasakan siswa menerapkan 5 adat sopan santun Tau Samawa dalam pergaulan sehari-hari di sekolah.\nLima Contoh Perilaku:\n1. Saling sakiki: Gerakan berbagi bekal dan meminjamkan alat tulis kepada teman.\n2. Saling satingi: Mengucapkan salam, mencium tangan guru, dan menghargai pendapat teman saat diskusi.\n3. Saling pendi\': Menjenguk atau menghibur teman yang sedang sedih/sakit.\n4. Saling beme: Belajar kelompok untuk membimbing teman yang belum paham pelajaran.\n5. Saling satotang: Saling mengingatkan untuk menjaga kebersihan kelas dan tertib beribadah.\nManfaat: Lingkungan sekolah menjadi rukun, damai, saling menghormati, dan budaya Samawa tetap lestari.',
        explanation: 'Rubrik HOTS/Proyek: Memuat judul, tujuan, kelima contoh adat Tau Samawa secara tepat, serta manfaat bagi warga sekolah.'
      }
    ]
  }
];

/* ----------------------------------------------------------------------------
   STATE APLIKASI & LOCALSTORAGE
   ---------------------------------------------------------------------------- */
let appState = {
  studentName: '',
  history: [],
  wrongBank: {}
};

let currentSession = {
  subject: null,
  questions: [],
  currentIndex: 0,
  userAnswers: {},
  isRetryWrongOnly: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appState = {
        studentName: parsed.studentName || '',
        history: Array.isArray(parsed.history) ? parsed.history : [],
        wrongBank: parsed.wrongBank || {}
      };
    }
  } catch (e) {
    console.warn('Gagal membaca localStorage:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn('Gagal menyimpan localStorage:', e);
  }
}

function saveStudentName(val) {
  appState.studentName = val.trim();
  saveState();
}

/* ----------------------------------------------------------------------------
   INISIALISASI & NAVIGASI HALAMAN
   ---------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  const nameInput = document.getElementById('student-name-input');
  if (nameInput && appState.studentName) {
    nameInput.value = appState.studentName;
  }
  renderHome();
});

function switchView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(viewId);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  renderHome();
  switchView('view-home');
}

function renderHome() {
  const totalQuestions = SUBJECTS.reduce((sum, s) => sum + s.questions.length, 0);
  document.getElementById('total-bank-count').textContent = totalQuestions;
  document.getElementById('completed-sessions-count').textContent = appState.history.length;

  const grid = document.getElementById('subject-grid');
  grid.innerHTML = '';

  SUBJECTS.forEach(subj => {
    const subjHistory = appState.history.filter(h => h.subjectId === subj.id);
    const bestScore = subjHistory.length
      ? Math.max(...subjHistory.map(h => h.score))
      : null;
    const wrongCount = (appState.wrongBank[subj.id] || []).length;

    const card = document.createElement('div');
    card.className = 'subject-card';
    card.onclick = () => openSubject(subj.id);
    card.innerHTML = `
      <div>
        <div class="subject-card-top">
          <div class="subject-icon">${subj.icon}</div>
          <div>
            <h4>${subj.name}</h4>
            <div class="subject-source">${subj.questions.length} Butir Soal Lengkap</div>
          </div>
        </div>
        <p class="subject-desc">${subj.description}</p>
      </div>
      <div class="subject-card-footer">
        <span>${wrongCount > 0 ? `⚠️ ${wrongCount} perlu diulang` : '📘 Materi + Latihan'}</span>
        <span class="score-pill">${bestScore !== null ? `Nilai Tertinggi: ${bestScore}` : 'Mulai Belajar →'}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openSubject(subjectId) {
  const subj = SUBJECTS.find(s => s.id === subjectId);
  if (!subj) return;

  currentSession.subject = subj;

  document.getElementById('subject-detail-header').innerHTML = `
    <div style="font-size:2.6rem">${subj.icon}</div>
    <div>
      <span style="background:rgba(255,255,255,0.2);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:800">
        Sumber: ${subj.source}
      </span>
      <h2 style="font-size:1.6rem;font-weight:900;margin-top:4px">${subj.name} — Kelas IV (Fase B)</h2>
      <p style="opacity:0.95">${subj.description}</p>
    </div>
  `;

  document.getElementById('subject-material-content').innerHTML = subj.materialHTML;

  const total = subj.questions.length;
  const select = document.getElementById('question-count-select');
  select.innerHTML = '';
  const presets = [total, 10, 5].filter((v, idx, arr) => v <= total && arr.indexOf(v) === idx);
  presets.forEach(num => {
    const opt = document.createElement('option');
    opt.value = num;
    opt.textContent = num === total ? `Semua Soal (${total} butir - Lengkap)` : `${num} Soal Latihan`;
    select.appendChild(opt);
  });

  const soloCounts = {};
  subj.questions.forEach(q => {
    soloCounts[q.solo] = (soloCounts[q.solo] || 0) + 1;
  });
  const soloText = Object.entries(soloCounts).map(([k, v]) => `${k} (${v})`).join(', ');

  document.getElementById('subject-meta-info').innerHTML = `
    <strong>Komposisi Level SOLO:</strong> ${soloText}<br/>
    <strong>Bentuk Soal:</strong> PG, PG Kompleks, Benar/Salah, Menjodohkan, Isian, dan Uraian/HOTS.
  `;

  const wrongIds = appState.wrongBank[subj.id] || [];
  const retryBox = document.getElementById('wrong-retry-banner');
  if (wrongIds.length > 0) {
    retryBox.classList.remove('hidden');
    document.getElementById('saved-wrong-count').textContent = wrongIds.length;
  } else {
    retryBox.classList.add('hidden');
  }

  switchView('view-subject');
}

/* ----------------------------------------------------------------------------
   LOGIKA PENGACAKAN & MULAI UJIAN
   ---------------------------------------------------------------------------- */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareQuestionInstance(q, shouldShuffle) {
  const clone = JSON.parse(JSON.stringify(q));
  if (!shouldShuffle) return clone;

  if (clone.type === 'pg') {
    const indexed = clone.options.map((text, idx) => ({ text, isCorrect: idx === clone.answer }));
    const shuffled = shuffleArray(indexed);
    clone.options = shuffled.map(x => x.text);
    clone.answer = shuffled.findIndex(x => x.isCorrect);
  } else if (clone.type === 'pgk') {
    const indexed = clone.options.map((text, idx) => ({ text, isCorrect: clone.answer.includes(idx) }));
    const shuffled = shuffleArray(indexed);
    clone.options = shuffled.map(x => x.text);
    clone.answer = shuffled.map((x, idx) => (x.isCorrect ? idx : -1)).filter(idx => idx !== -1);
  } else if (clone.type === 'matching') {
    const indexedRight = clone.rightOptions.map((text, origIdx) => ({ text, origIdx }));
    const shuffledRight = shuffleArray(indexedRight);
    clone.rightOptions = shuffledRight.map(x => x.text);
    clone.answer = clone.answer.map(origAnsIdx =>
      shuffledRight.findIndex(item => item.origIdx === origAnsIdx)
    );
  }
  return clone;
}

function startQuiz(customQuestionList = null, isRetry = false) {
  const subj = currentSession.subject;
  if (!subj) return;

  const shouldShuffle = document.getElementById('shuffle-questions-chk').checked;
  const requestedCount = parseInt(document.getElementById('question-count-select').value, 10) || subj.questions.length;

  let pool = customQuestionList ? [...customQuestionList] : [...subj.questions];
  if (shouldShuffle) {
    pool = shuffleArray(pool);
  }
  if (!customQuestionList) {
    pool = pool.slice(0, requestedCount);
  }

  currentSession.questions = pool.map(q => prepareQuestionInstance(q, shouldShuffle));
  currentSession.currentIndex = 0;
  currentSession.userAnswers = {};
  currentSession.isRetryWrongOnly = isRetry;

  document.getElementById('quiz-subject-badge').textContent = `${subj.icon} ${subj.name}`;
  renderQuestion();
  switchView('view-quiz');
}

function retrySavedWrongQuestions() {
  const subj = currentSession.subject;
  if (!subj) return;
  const wrongIds = appState.wrongBank[subj.id] || [];
  const wrongQs = subj.questions.filter(q => wrongIds.includes(q.id));
  if (wrongQs.length === 0) return;
  startQuiz(wrongQs, true);
}

function retryCurrentWrongQuestions() {
  if (!currentSession.lastWrongQuestions || currentSession.lastWrongQuestions.length === 0) return;
  const subj = currentSession.subject;
  const originalQs = subj.questions.filter(q =>
    currentSession.lastWrongQuestions.some(wq => wq.id === q.id)
  );
  startQuiz(originalQs, true);
}

function restartSameSubject() {
  startQuiz(null, false);
}

function confirmQuitQuiz() {
  if (confirm('Keluar dari latihan soal ini? Jawaban yang belum dikumpulkan tidak akan dinilai.')) {
    openSubject(currentSession.subject.id);
  }
}

/* ----------------------------------------------------------------------------
   RENDER SOAL & INPUT JAWABAN SESUAI BENTUK SOAL
   ---------------------------------------------------------------------------- */
const TYPE_LABELS = {
  pg: 'Pilihan Ganda',
  pgk: 'Pilihan Ganda Kompleks',
  tf: 'Benar / Salah',
  matching: 'Menjodohkan',
  short: 'Isian Singkat',
  multi_short: 'Isian Terstruktur',
  essay: 'Uraian / HOTS'
};

function renderQuestion() {
  const idx = currentSession.currentIndex;
  const total = currentSession.questions.length;
  const q = currentSession.questions[idx];

  document.getElementById('quiz-solo-badge').textContent = `SOLO: ${q.solo}`;
  document.getElementById('quiz-type-badge').textContent = TYPE_LABELS[q.type] || q.type;
  document.getElementById('quiz-counter-text').textContent = `Soal ${idx + 1} dari ${total}`;
  document.getElementById('quiz-progress-fill').style.width = `${((idx + 1) / total) * 100}%`;

  const passageEl = document.getElementById('question-passage-area');
  if (q.passage) {
    passageEl.textContent = q.passage;
    passageEl.classList.remove('hidden');
  } else {
    passageEl.classList.add('hidden');
  }

  const visualEl = document.getElementById('question-visual-area');
  if (q.visual && VISUALS[q.visual]) {
    visualEl.innerHTML = VISUALS[q.visual];
    visualEl.classList.remove('hidden');
  } else {
    visualEl.classList.add('hidden');
  }

  document.getElementById('question-prompt-area').textContent = q.prompt;

  const inputArea = document.getElementById('question-input-area');
  inputArea.innerHTML = '';
  const savedAns = currentSession.userAnswers[q.id];

  if (q.type === 'pg') {
    const list = document.createElement('div');
    list.className = 'option-list';
    const letters = ['A', 'B', 'C', 'D', 'E'];
    q.options.forEach((optText, optIdx) => {
      const label = document.createElement('label');
      label.className = `option-item ${savedAns === optIdx ? 'selected' : ''}`;
      label.innerHTML = `
        <input type="radio" name="q_${q.id}" ${savedAns === optIdx ? 'checked' : ''} />
        <span><strong>${letters[optIdx]}.</strong> ${optText}</span>
      `;
      label.onclick = () => {
        currentSession.userAnswers[q.id] = optIdx;
        renderQuestion();
      };
      list.appendChild(label);
    });
    inputArea.appendChild(list);
  } else if (q.type === 'pgk') {
    const currentArr = Array.isArray(savedAns) ? savedAns : [];
    const list = document.createElement('div');
    list.className = 'option-list';
    const letters = ['A', 'B', 'C', 'D', 'E'];
    q.options.forEach((optText, optIdx) => {
      const checked = currentArr.includes(optIdx);
      const label = document.createElement('label');
      label.className = `option-item ${checked ? 'selected' : ''}`;
      label.innerHTML = `
        <input type="checkbox" ${checked ? 'checked' : ''} />
        <span><strong>${letters[optIdx]}.</strong> ${optText}</span>
      `;
      label.onclick = (e) => {
        e.preventDefault();
        const nextSet = new Set(currentArr);
        if (nextSet.has(optIdx)) nextSet.delete(optIdx);
        else nextSet.add(optIdx);
        currentSession.userAnswers[q.id] = Array.from(nextSet).sort();
        renderQuestion();
      };
      list.appendChild(label);
    });
    inputArea.appendChild(list);
  } else if (q.type === 'tf') {
    const currentArr = Array.isArray(savedAns) ? savedAns : new Array(q.statements.length).fill(null);
    const table = document.createElement('table');
    table.className = 'interactive-table';
    table.innerHTML = `
      <thead><tr><th>No</th><th>Pernyataan</th><th style="width:170px">Pilihan</th></tr></thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector('tbody');
    q.statements.forEach((stmt, sIdx) => {
      const tr = document.createElement('tr');
      const val = currentArr[sIdx];
      tr.innerHTML = `
        <td>${sIdx + 1}</td>
        <td>${stmt}</td>
        <td>
          <div class="tf-btn-group">
            <button type="button" class="tf-choice ${val === true ? 'active-true' : ''}" data-val="true">Benar</button>
            <button type="button" class="tf-choice ${val === false ? 'active-false' : ''}" data-val="false">Salah</button>
          </div>
        </td>
      `;
      tr.querySelectorAll('.tf-choice').forEach(btn => {
        btn.onclick = () => {
          const updated = [...currentArr];
          updated[sIdx] = btn.dataset.val === 'true';
          currentSession.userAnswers[q.id] = updated;
          renderQuestion();
        };
      });
      tbody.appendChild(tr);
    });
    inputArea.appendChild(table);
  } else if (q.type === 'matching') {
    const currentArr = Array.isArray(savedAns) ? savedAns : new Array(q.leftItems.length).fill(-1);
    const table = document.createElement('table');
    table.className = 'interactive-table';
    table.innerHTML = `
      <thead><tr><th>No</th><th>Pernyataan / Soal</th><th>Pasangan Jawaban</th></tr></thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector('tbody');
    q.leftItems.forEach((leftText, lIdx) => {
      const tr = document.createElement('tr');
      const select = document.createElement('select');
      select.className = 'match-select';
      select.innerHTML = `<option value="-1">-- Pilih Pasangan --</option>` +
        q.rightOptions.map((rText, rIdx) =>
          `<option value="${rIdx}" ${currentArr[lIdx] === rIdx ? 'selected' : ''}>${rText}</option>`
        ).join('');
      select.onchange = (e) => {
        const updated = [...currentArr];
        updated[lIdx] = parseInt(e.target.value, 10);
        currentSession.userAnswers[q.id] = updated;
        renderNumberGrid();
      };
      tr.innerHTML = `<td>${lIdx + 1}</td><td>${leftText}</td><td></td>`;
      tr.children[2].appendChild(select);
      tbody.appendChild(tr);
    });
    inputArea.appendChild(table);
  } else if (q.type === 'short') {
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'text-answer-input';
    inp.placeholder = 'Ketik jawaban singkatmu di sini...';
    inp.value = typeof savedAns === 'string' ? savedAns : '';
    inp.oninput = (e) => {
      currentSession.userAnswers[q.id] = e.target.value;
      renderNumberGrid();
    };
    inputArea.appendChild(inp);
  } else if (q.type === 'multi_short') {
    const currentArr = Array.isArray(savedAns) ? savedAns : new Array(q.fields.length).fill('');
    q.fields.forEach((field, fIdx) => {
      const wrap = document.createElement('div');
      wrap.style.marginBottom = '10px';
      const lbl = document.createElement('label');
      lbl.className = 'sub-input-label';
      lbl.textContent = field.label;
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'text-answer-input';
      inp.placeholder = 'Ketik jawaban...';
      inp.value = currentArr[fIdx] || '';
      inp.oninput = (e) => {
        const updated = [...currentArr];
        updated[fIdx] = e.target.value;
        currentSession.userAnswers[q.id] = updated;
        renderNumberGrid();
      };
      wrap.appendChild(lbl);
      wrap.appendChild(inp);
      inputArea.appendChild(wrap);
    });
  } else if (q.type === 'essay') {
    const ta = document.createElement('textarea');
    ta.className = 'textarea-answer';
    ta.placeholder = 'Tuliskan jawaban uraianmu secara lengkap dan jelas di sini...';
    ta.value = typeof savedAns === 'string' ? savedAns : '';
    ta.oninput = (e) => {
      currentSession.userAnswers[q.id] = e.target.value;
      renderNumberGrid();
    };
    inputArea.appendChild(ta);
  }

  document.getElementById('btn-prev-q').disabled = idx === 0;
  if (idx === total - 1) {
    document.getElementById('btn-next-q').classList.add('hidden');
    document.getElementById('btn-submit-quiz').classList.remove('hidden');
  } else {
    document.getElementById('btn-next-q').classList.remove('hidden');
    document.getElementById('btn-submit-quiz').classList.add('hidden');
  }

  renderNumberGrid();
}

function isQuestionAnswered(q) {
  const ans = currentSession.userAnswers[q.id];
  if (ans === undefined || ans === null) return false;
  if (q.type === 'pg') return typeof ans === 'number';
  if (q.type === 'pgk') return Array.isArray(ans) && ans.length > 0;
  if (q.type === 'tf') return Array.isArray(ans) && ans.every(v => v === true || v === false);
  if (q.type === 'matching') return Array.isArray(ans) && ans.every(v => v >= 0);
  if (q.type === 'short' || q.type === 'essay') return typeof ans === 'string' && ans.trim().length > 0;
  if (q.type === 'multi_short') return Array.isArray(ans) && ans.some(v => v && v.trim().length > 0);
  return false;
}

function renderNumberGrid() {
  const grid = document.getElementById('question-number-grid');
  grid.innerHTML = '';
  currentSession.questions.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `num-btn ${isQuestionAnswered(q) ? 'answered' : ''} ${idx === currentSession.currentIndex ? 'current' : ''}`;
    btn.textContent = idx + 1;
    btn.onclick = () => {
      currentSession.currentIndex = idx;
      renderQuestion();
    };
    grid.appendChild(btn);
  });
}

function prevQuestion() {
  if (currentSession.currentIndex > 0) {
    currentSession.currentIndex--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (currentSession.currentIndex < currentSession.questions.length - 1) {
    currentSession.currentIndex++;
    renderQuestion();
  }
}

/* ----------------------------------------------------------------------------
   KOREKSI OTOMATIS, RUBRIK PENILAIAN, PEMBAHASAN & SIMPAN PROGRES
   ---------------------------------------------------------------------------- */
function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function gradeQuestion(q, userAns) {
  const maxScore = q.weight || 1;
  let earned = 0;
  let userText = 'Belum dijawab';
  let correctText = '';

  if (q.type === 'pg') {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    correctText = `${letters[q.answer]}. ${q.options[q.answer]}`;
    if (typeof userAns === 'number') {
      userText = `${letters[userAns]}. ${q.options[userAns]}`;
      if (userAns === q.answer) earned = maxScore;
    }
  } else if (q.type === 'pgk') {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    correctText = q.answer.map(i => `${letters[i]}. ${q.options[i]}`).join(' | ');
    if (Array.isArray(userAns) && userAns.length > 0) {
      userText = userAns.map(i => `${letters[i]}. ${q.options[i]}`).join(' | ');
      const hasWrong = userAns.some(i => !q.answer.includes(i));
      const correctChosen = userAns.filter(i => q.answer.includes(i)).length;
      if (!hasWrong && correctChosen === q.answer.length) {
        earned = maxScore;
      } else if (!hasWrong && correctChosen > 0) {
        earned = Math.round((correctChosen / q.answer.length) * maxScore * 10) / 10;
      }
    }
  } else if (q.type === 'tf') {
    correctText = q.statements.map((s, i) => `(${i + 1}) ${q.answer[i] ? 'Benar' : 'Salah'}`).join(', ');
    if (Array.isArray(userAns)) {
      userText = q.statements.map((s, i) =>
        `(${i + 1}) ${userAns[i] === true ? 'Benar' : userAns[i] === false ? 'Salah' : '-'}`
      ).join(', ');
      let correctCount = 0;
      q.answer.forEach((ans, i) => {
        if (userAns[i] === ans) correctCount++;
      });
      earned = Math.round((correctCount / q.answer.length) * maxScore * 10) / 10;
    }
  } else if (q.type === 'matching') {
    correctText = q.leftItems.map((l, i) => `${l} → ${q.rightOptions[q.answer[i]]}`).join(' | ');
    if (Array.isArray(userAns)) {
      userText = q.leftItems.map((l, i) =>
        `${l} → ${userAns[i] >= 0 ? q.rightOptions[userAns[i]] : '-'}`
      ).join(' | ');
      let correctCount = 0;
      q.answer.forEach((ans, i) => {
        if (userAns[i] === ans) correctCount++;
      });
      earned = Math.round((correctCount / q.answer.length) * maxScore * 10) / 10;
    }
  } else if (q.type === 'short') {
    correctText = q.sampleAnswer;
    if (typeof userAns === 'string' && userAns.trim()) {
      userText = userAns.trim();
      const norm = normalizeText(userAns);
      const isMatch = q.acceptedAnswers.some(acc => norm === normalizeText(acc) || norm.includes(normalizeText(acc)));
      if (isMatch) earned = maxScore;
    }
  } else if (q.type === 'multi_short') {
    correctText = q.fields.map(f => `${f.label} ${f.sample}`).join(' | ');
    if (Array.isArray(userAns)) {
      userText = q.fields.map((f, i) => `${f.label} ${userAns[i] || '-'}`).join(' | ');
      let correctCount = 0;
      q.fields.forEach((f, i) => {
        const norm = normalizeText(userAns[i] || '');
        if (norm && f.accepted.some(acc => norm === normalizeText(acc) || norm.includes(normalizeText(acc)))) {
          correctCount++;
        }
      });
      earned = Math.round((correctCount / q.fields.length) * maxScore * 10) / 10;
    }
  } else if (q.type === 'essay') {
    correctText = q.sampleAnswer;
    if (typeof userAns === 'string' && userAns.trim()) {
      userText = userAns.trim();
      const norm = normalizeText(userAns);
      const kws = q.keywords || [];
      if (kws.length > 0) {
        const matched = kws.filter(k => norm.includes(normalizeText(k))).length;
        const ratio = Math.min(1, matched / Math.max(1, Math.ceil(kws.length * 0.6)));
        earned = Math.round(ratio * maxScore * 10) / 10;
        if (earned === 0 && norm.length >= 15) {
          earned = Math.round(maxScore * 0.3 * 10) / 10;
        }
      } else if (norm.length >= 10) {
        earned = maxScore;
      }
    }
  }

  const status = earned >= maxScore ? 'correct' : earned > 0 ? 'partial' : 'wrong';
  return { earned, maxScore, status, userText, correctText };
}

function submitQuiz() {
  const subj = currentSession.subject;
  let totalEarned = 0;
  let totalMax = 0;
  const results = [];
  const wrongQs = [];

  currentSession.questions.forEach((q, idx) => {
    const res = gradeQuestion(q, currentSession.userAnswers[q.id]);
    totalEarned += res.earned;
    totalMax += res.maxScore;
    results.push({ index: idx + 1, question: q, ...res });
    if (res.status !== 'correct') {
      wrongQs.push(q);
    }
  });

  const finalScore = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;
  currentSession.lastWrongQuestions = wrongQs;

  const prevWrongSet = new Set(appState.wrongBank[subj.id] || []);
  results.forEach(r => {
    if (r.status === 'correct') {
      prevWrongSet.delete(r.question.id);
    } else {
      prevWrongSet.add(r.question.id);
    }
  });
  appState.wrongBank[subj.id] = Array.from(prevWrongSet);

  appState.history.unshift({
    date: new Date().toLocaleString('id-ID'),
    studentName: appState.studentName || 'Siswa Kelas IV',
    subjectId: subj.id,
    subjectName: subj.name,
    score: finalScore,
    earned: Math.round(totalEarned * 10) / 10,
    max: totalMax,
    questionCount: currentSession.questions.length
  });
  saveState();

  renderResultView(finalScore, totalEarned, totalMax, results, wrongQs);
  switchView('view-result');
}

function renderResultView(finalScore, totalEarned, totalMax, results, wrongQs) {
  const subj = currentSession.subject;
  document.getElementById('result-score-value').textContent = finalScore;
  document.getElementById('result-subject-label').textContent = `${subj.icon} ${subj.name} (${results.length} Soal)`;

  let predicate = 'Terus Semangat Belajar! Ayo Ulangi Soal yang Salah.';
  if (finalScore >= 90) predicate = 'Luar Biasa! Predikat Sangat Baik (A)';
  else if (finalScore >= 75) predicate = 'Bagus Sekali! Predikat Baik (B)';
  else if (finalScore >= 60) predicate = 'Cukup Baik! Yuk Pelajari Pembahasannya (C)';

  document.getElementById('result-predicate-title').textContent = predicate;
  document.getElementById('result-detail-text').textContent =
    `Siswa: ${appState.studentName || 'Kelas IV SDN SP 3 Prode'} • Skor Perolehan: ${Math.round(totalEarned * 10) / 10} dari ${totalMax} poin.`;

  const retryBtn = document.getElementById('btn-retry-wrong');
  if (wrongQs.length > 0) {
    retryBtn.classList.remove('hidden');
    document.getElementById('current-wrong-count').textContent = wrongQs.length;
  } else {
    retryBtn.classList.add('hidden');
  }

  const reviewList = document.getElementById('review-list');
  reviewList.innerHTML = '';

  results.forEach(item => {
    const q = item.question;
    const statusBadge =
      item.status === 'correct'
        ? '<span class="badge-green">✅ Benar</span>'
        : item.status === 'partial'
        ? '<span class="badge-type">⚠️ Sebagian Tepat</span>'
        : '<span style="background:#fee2e2;color:#b91c1c;padding:4px 10px;border-radius:999px;font-size:0.8rem;font-weight:800">❌ Perlu Diperbaiki</span>';

    const card = document.createElement('div');
    card.className = `review-card ${item.status}`;
    card.innerHTML = `
      <div class="review-header">
        <div>
          <strong>Soal Nomor ${item.index}</strong>
          <span class="badge-solo" style="margin-left:6px">SOLO: ${q.solo}</span>
          <span class="badge-blue" style="margin-left:4px">${TYPE_LABELS[q.type]}</span>
        </div>
        <div>
          ${statusBadge}
          <strong style="margin-left:8px;font-size:0.9rem">Skor: ${item.earned}/${item.maxScore}</strong>
        </div>
      </div>
      ${q.visual && VISUALS[q.visual] ? `<div class="visual-box">${VISUALS[q.visual]}</div>` : ''}
      <p style="font-weight:800;margin-bottom:8px;white-space:pre-line">${q.prompt}</p>
      <p style="font-size:0.92rem;margin-bottom:4px"><strong>Jawabanmu:</strong> ${item.userText}</p>
      <p style="font-size:0.92rem;color:#15803d"><strong>Kunci / Pedoman Jawaban:</strong><br/><span style="white-space:pre-line">${item.correctText}</span></p>
      <div class="explanation-box">
        <strong>💡 Pembahasan:</strong> ${q.explanation}
      </div>
    `;
    reviewList.appendChild(card);
  });
}

/* ----------------------------------------------------------------------------
   MODAL PROGRES BELAJAR (LOCALSTORAGE)
   ---------------------------------------------------------------------------- */
function openProgressModal() {
  const modal = document.getElementById('progress-modal');
  const body = document.getElementById('progress-modal-body');

  if (appState.history.length === 0) {
    body.innerHTML = `<p class="muted" style="padding:16px 0">Belum ada riwayat pengerjaan soal yang tersimpan di perangkat ini. Yuk pilih mata pelajaran dan mulai berlatih!</p>`;
  } else {
    body.innerHTML = `
      <table class="interactive-table">
        <thead>
          <tr>
            <th>Waktu</th>
            <th>Nama Siswa</th>
            <th>Mata Pelajaran</th>
            <th>Nilai</th>
          </tr>
        </thead>
        <tbody>
          ${appState.history.slice(0, 20).map(h => `
            <tr>
              <td>${h.date}</td>
              <td>${h.studentName}</td>
              <td>${h.subjectName} (${h.questionCount} soal)</td>
              <td><strong>${h.score}</strong> <small class="muted">(${h.earned}/${h.max})</small></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }
  modal.classList.remove('hidden');
}

function closeProgressModal() {
  document.getElementById('progress-modal').classList.add('hidden');
}

function clearAllProgress() {
  if (confirm('Hapus semua riwayat nilai dan daftar soal salah dari perangkat ini?')) {
    appState.history = [];
    appState.wrongBank = {};
    saveState();
    openProgressModal();
    renderHome();
  }
}
