# Portal Belajar Logika, Silogisme & Bayes — TIU CPNS 2026

Aplikasi web statis (*single-file*, 100% *offline-ready*) untuk mempelajari logika formal, silogisme deduktif, penalaran induktif (sesuai KepmenPANRB No. 674 Tahun 2026), probabilitas, Teorema Bayes, dan *Expected Value*. Dirancang dengan bahasa baku, literal, runut, dan dilengkapi mode **Ramah Baca** untuk mendukung pembaca pemula, ASD, ADHD, dan Disleksia.

## Isi Repositori

- `index.html` — Aplikasi web utama (7 Modul Belajar + Glosarium Istilah + 5 Lab Visual Interaktif + Bank 80 Soal CAT terverifikasi).
- `.nojekyll` — Menonaktifkan pemrosesan Jekyll agar GitHub Pages langsung menyajikan `index.html`.
- `docs/` — Arsip naskah Markdown asli seluruh 7 modul, glosarium, dan buku kurikulum gabungan.

## Cara Hosting di GitHub Pages (Gratis)

1. Buat repositori baru di GitHub (atur visibilitas ke **Public** untuk GitHub Pages gratis).
2. Unggah seluruh isi paket ini (`index.html`, `.nojekyll`, `README.md`, dan folder `docs/`) ke *root* repositori pada branch `main` (bisa lewat tombol **Add file → Upload files** atau `git push`).
3. Buka tab **Settings → Pages**, pada bagian **Build and deployment** pilih Source **Deploy from a branch**, lalu pilih Branch **`main`** dan folder **`/(root)`**, kemudian klik **Save**.
4. Tunggu 1–2 menit hingga tautan situs aktif di `https://<username>.github.io/<nama-repo>/`.
