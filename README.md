# Portal Belajar Logika, Induktif & Analitis — TIU CPNS 2026

Aplikasi web statis (*offline-ready* untuk belajar & latihan) untuk persiapan TIU CPNS 2026 (mengacu KepmenPANRB No. 674 Tahun 2026), mencakup:

- **3 Kategori Kurikulum Terpisah**:
  1. **Penalaran Induktif & Analitis** — 6 Unit lengkap (~35 ribu kata utuh tanpa pemotongan).
  2. **Logika Deduktif & Silogisme** — 5 Modul inti.
  3. **Probabilitas, Teorema Bayes & Glosarium**.
- **5 Lab Visual Interaktif** (Diagram Venn, Tabel Kebenaran, Kalkulator Bayes, Monty Hall, Expected Value).
- **Bank 239 Soal Terverifikasi CAT BKN** terpisah dalam **3 Subtes TIU & 21 Batch** (112 Logika Deduktif, 66 Penalaran Induktif, 61 Penalaran Analitis).
- **Mode Ramah Baca** (Terang / Sepia / Gelap, skala font, ramah disleksia, penggaris baca) + **Riwayat & Analisis Kecepatan CAT**.

## Isi Repositori untuk GitHub Pages

- `index.html` — Entry statis hasil build produksi (otomatis mengarah ke bundel ber-hash di `./assets/`).
- `assets/` — Bundel JS & CSS produksi ber-hash untuk GitHub Pages.
- `.nojekyll` — Menonaktifkan pemrosesan Jekyll agar GitHub Pages langsung menyajikan `index.html` dan `assets/`.
- `GITHUB_PAGES_SYNC.md` — Aturan wajib sinkronisasi build statis setiap kali ada perubahan kode/materi/soal.

## Cara Hosting di GitHub Pages (Gratis)

1. Push seluruh isi repositori ke branch **`main`**.
2. Buka tab **Settings → Pages** di GitHub, pada **Build and deployment** pilih Source **Deploy from a branch**, lalu pilih Branch **`main`** dan folder **`/(root)`**, kemudian klik **Save**.
3. Tunggu 1–2 menit hingga situs aktif di `https://<username>.github.io/<nama-repo>/`.
4. Jika browser masih menampilkan versi lama karena cache, tekan **Ctrl+Shift+R** (desktop) atau hapus cache tab di browser HP.
