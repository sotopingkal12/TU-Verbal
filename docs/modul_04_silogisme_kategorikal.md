# Modul 4: Silogisme Kategorikal, Diagram Venn 3 Lingkaran, dan 6 Aturan Formal

Modul ini membahas cara menguji sah atau tidaknya argumen silogisme yang terdiri atas dua premis dan satu kesimpulan. Kamu akan mempelajari dua metode uji yang saling melengkapi: metode gambar (Diagram Venn) dan metode daftar cek (6 Aturan Formal).

## 1. Struktur Dasar Silogisme: 3 Term, *Mood*, dan *Figure*

**Silogisme kategorikal** adalah argumen yang terdiri atas **2 premis** dan **1 kesimpulan**. Ketiga kalimat tersebut berbentuk A, E, I, atau O dan memuat tepat **3 term** (kelompok).

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Tujuan silogisme adalah menghubungkan dua kelompok yang belum bertemu langsung di premis, yaitu Subjek kesimpulan ($S$) dan Predikat kesimpulan ($P$). Keduanya dihubungkan oleh kelompok ketiga yang disebut **Term Tengah ($M$)**. Jika $M$ tidak mengikat $S$ dan $P$ dengan benar, kesimpulan tidak sah.

Berikut nama ketiga term pada silogisme:

* **Term Mayor ($P$):** Predikat pada kesimpulan (muncul di Premis Mayor).
* **Term Minor ($S$):** Subjek pada kesimpulan (muncul di Premis Minor).
* **Term Tengah ($M$):** Term penghubung yang muncul di kedua premis, tetapi **tidak muncul di kesimpulan**.

Setiap bentuk silogisme memiliki kode **`[Mood]-[Figure]`** (contoh: `AAA-1` atau *Barbara*):

* ***Mood*** adalah urutan huruf jenis proposisi: Premis Mayor, Premis Minor, lalu Kesimpulan.
* ***Figure*** adalah posisi Term Tengah ($M$) di kedua premis:
  * **Figur 1:** $M\text{–}P,\; S\text{–}M \vdash S\text{–}P$
  * **Figur 2:** $P\text{–}M,\; S\text{–}M \vdash S\text{–}P$
  * **Figur 3:** $M\text{–}P,\; M\text{–}S \vdash S\text{–}P$
  * **Figur 4:** $P\text{–}M,\; M\text{–}S \vdash S\text{–}P$

## 2. Menguji Silogisme dengan Diagram Venn 3 Lingkaran

Tiga lingkaran yang saling beririsan ($S, M, P$) membentuk **8 daerah** yang jelas batasnya. Kamu bisa menggunakan peta 8 daerah ini untuk melihat apakah kesimpulan benar-benar dijamin oleh premis.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Membayangkan hubungan tiga kelompok di dalam kepala saja mudah keliru saat soal mulai panjang. Diagram Venn mengubah kalimat abstrak menjadi gambar yang pasti: **arsiran** berarti *"daerah ini kosong"*, dan tanda **`X`** berarti *"minimal ada 1 anggota di sini"*. Kamu hanya perlu menggambar premisnya; jika kesimpulan otomatis sudah terlihat di gambar, silogisme tersebut pasti valid.

| Kode Daerah | Arti Himpunan | Posisi pada 3 Lingkaran |
| :---: | :--- | :--- |
| **R1** | $S \cap \neg M \cap \neg P$ | Hanya di dalam $S$ |
| **R2** | $S \cap M \cap \neg P$ | Irisan $S$ dan $M$, di luar $P$ |
| **R3** | $S \cap M \cap P$ | **Pusat** (irisan $S$, $M$, dan $P$) |
| **R4** | $S \cap \neg M \cap P$ | Irisan $S$ dan $P$, di luar $M$ |
| **R5** | $\neg S \cap M \cap \neg P$ | Hanya di dalam $M$ |
| **R6** | $\neg S \cap M \cap P$ | Irisan $M$ dan $P$, di luar $S$ |
| **R7** | $\neg S \cap \neg M \cap P$ | Hanya di dalam $P$ |
| **R8** | $\neg S \cap \neg M \cap \neg P$ | Di luar ketiga lingkaran |

### Langkah Uji Validitas Diagram Venn

Ikuti 4 langkah ini secara berurutan:

1. **Gambar premisnya saja.** Jangan pernah menggambar kesimpulan ke dalam diagram.
2. **Gambar premis Universal (A atau E — arsiran) terlebih dahulu**, baru setelah itu gambar premis Partikular (I atau O — tanda `X`).
3. **Gunakan aturan garis batas untuk `X`.** Jika tanda `X` bisa berada di dua sub-daerah yang sama-sama belum diarsir, letakkan `X` tepat di **garis pemisah** di antara keduanya. Artinya, kita tidak tahu pasti di sisi mana anggota itu berada.
4. **Periksa kesimpulan.** Silogisme dinyatakan **VALID** jika dan hanya jika isi kesimpulan sudah **otomatis terbaca** di diagram hanya dari gambar premis.

### Tiga Contoh Utama untuk Dicoba

* **Barbara (`AAA-1`) — VALID:** Premis 1 (*Semua $M$ adalah $P$*) mengarsir **R2 & R5**. Premis 2 (*Semua $S$ adalah $M$*) mengarsir **R1 & R4**. Sisa lingkaran $S$ yang tidak diarsir hanya **R3** (seluruhnya di dalam $P$). Jadi, *Semua $S$ adalah $P$* terbukti **VALID**.
* **Darii (`AII-1`) — VALID:** Premis 1 (*Semua $M$ adalah $P$*) mengarsir **R2 & R5**. Premis 2 (*Sebagian $S$ adalah $M$*) harus menaruh `X` di **R2** atau **R3**. Karena **R2** sudah diarsir kosong, `X` otomatis jatuh di **R3** (di dalam $S \cap P$). Jadi, *Sebagian $S$ adalah $P$* terbukti **VALID**.
* **Kesalahan Term Tengah (`AII-2`) — INVALID:** Premis 1 (*Semua $P$ adalah $M$*) mengarsir **R4 & R7**. Premis 2 (*Sebagian $S$ adalah $M$*) menaruh `X` di garis batas antara **R2** dan **R3** karena keduanya belum diarsir. Kita tidak tahu apakah `X` berada di dalam $P$ (R3) atau di luar $P$ (R2). Jadi, kesimpulan tentang hubungan $S$ dan $P$ **INVALID**.

> **Latihan Visual Langsung**
> Buka **Lab 1: Simulator Diagram Venn 3 Lingkaran** di aplikasi web untuk melihat gambar visual **Barbara (`AAA-1`)**, **Darii (`AII-1`)**, dan **`AII-2`** secara langsung langkah demi langkah.

## 3. Enam Aturan Formal Silogisme (Saringan Cepat Ujian)

Secara matematis, kombinasi 4 jenis kalimat (A, E, I, O) pada 3 posisi kalimat dan 4 figur menghasilkan $4 \times 4 \times 4 \times 4 = 256$ bentuk silogisme kategorikal standar.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Menggambar Diagram Venn sangat jelas untuk belajar, tetapi memakan waktu saat ujian CAT. Enam aturan formal ini bekerja sebagai **daftar cek mekanis** untuk memeriksa validitas argumen dalam hitungan detik tanpa perlu menggambar lingkaran.

Seluruh **256 bentuk silogisme kategorikal standar sudah pasti memiliki 3 term** ($S, P, M$). Oleh karena itu, **Aturan 1** berfungsi sebagai pemeriksaan awal agar soal bahasa alami benar-benar hanya memakai 3 term dengan makna konsisten, sedangkan **Aturan 2 sampai 6** menyaring 256 bentuk standar tersebut menjadi tepat **15 bentuk valid Boolean**.

| No | Aturan Formal | Nama Kesalahan Jika Dilanggar |
| :---: | :--- | :--- |
| **1** | Harus ada **tepat 3 term** dengan makna yang konsisten di seluruh argumen. | *Fallacy of Four Terms* / *Equivocation* |
| **2** | **Term Tengah ($M$)** harus terdistribusi minimal pada **satu premis**. | *Fallacy of the Undistributed Middle* |
| **3** | Setiap term yang terdistribusi di kesimpulan **wajib terdistribusi juga di premisnya**. | *Illicit Major* (jika $P$ melanggar) / *Illicit Minor* (jika $S$ melanggar) |
| **4** | Minimal satu premis harus **afirmatif** (tidak boleh dua premis negatif). | *Exclusive Premises* (Dua Premis Negatif) |
| **5** | Kesimpulan bersifat negatif **jika dan hanya jika** terdapat tepat satu premis negatif. | *Drawing an Affirmative Conclusion from a Negative Premise* (atau sebaliknya) |
| **6** | Jika kedua premis **universal**, kesimpulan **wajib universal** (di logika Boolean). | *Existential Fallacy* |

Dari enam aturan di atas, muncul satu aturan turunan yang juga sangat berguna di ujian: **tidak ada silogisme valid yang memiliki dua premis partikular** (dua premis kata *"sebagian"*).

## 4. Kapan Memakai Diagram Venn dan Kapan Memakai Notasi Kuantor?

Diagram Venn berbasis lingkaran sangat nyaman dan mudah dibaca untuk soal dengan **2 sampai 3 kategori**. Namun, untuk soal yang melibatkan **4 kategori atau lebih**, lingkaran biasa tidak lagi cukup untuk membagi semua kemungkinan irisan dengan rapi.

Pada kondisi 4 kategori atau lebih tersebut, **notasi kuantor modern ($\forall, \exists$)** dan aturan logika kondisional (dari Modul 2) lebih mudah dipakai.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

### A. Daftar Lengkap 15 Modus Valid Boolean vs. 24 Tradisional vs. 14 Aristoteles

1. **15 Modus Valid Tanpa Syarat (Logika Modern / Boolean — 4 Figur):**
   * **Figur 1 (4):** *Barbara* (`AAA-1`), *Celarent* (`EAE-1`), *Darii* (`AII-1`), *Ferio* (`EIO-1`).
   * **Figur 2 (4):** *Cesare* (`EAE-2`), *Camestres* (`AEE-2`), *Festino* (`EIO-2`), *Baroco* (`AOO-2`).
   * **Figur 3 (4):** *Datisi* (`AII-3`), *Disamis* (`IAI-3`), *Ferison* (`EIO-3`), *Bocardo* (`OAO-3`).
   * **Figur 4 (3):** *Camenes* (`AEE-4`), *Dimaris* (`IAI-4`), *Fresison* (`EIO-4`).

2. **9 Modus Tambahan dengan *Existential Import* (Total 24 Modus Tradisional):**
   `AAI-1`, `EAO-1`, `AEO-2`, `EAO-2`, **`AAI-3` (*Darapti*)**, **`EAO-3` (*Felapton*)**, `AAI-4`, `AEO-4`, `EAO-4`. Kesembilan modus ini melanggar Aturan 6 (menarik kesimpulan partikular dari dua premis universal) sehingga gugur pada logika Boolean jika term subjek atau term tengah boleh kosong.

3. **Posisi Historis Aristoteles:**
   Aristoteles hanya menggunakan **3 figur** dengan **14 modus inti** (Figur 1–3, termasuk *Darapti* dan *Felapton* karena asumsi term tidak kosong). Ia membuktikan bahwa seluruh modus Figur 2 dan 3 dapat diturunkan dari *Barbara* dan *Celarent* melalui konversi atau bukti tak langsung (*reductio ad impossibile*).

### B. Jembatan Kuantor Modern ($\forall, \exists$)

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Bagian ini menyambungkan materi Modul 2 (*Jika–Maka*) dengan Modul 3–4 (*Semua/Sebagian*). Begitu kamu melihat bahwa *"Semua $S$ adalah $P$"* sama dengan *"Untuk setiap $x$, jika $x$ adalah $S$ maka $x$ adalah $P$"*, aturan kontraposisi dan silogisme menjadi satu sistem yang utuh.

* **Menjelaskan *existential import*:** Bentuk **A** ditulis $\forall x(Sx \to Px)$. Karena implikasi $Sx \to Px$ bernilai Benar secara vakum saat tidak ada $S$, proposisi **A** tidak menjamin keberadaan $S$. Sebaliknya, bentuk **I** ditulis $\exists x(Sx \land Px)$, yang secara tegas menyatakan ada minimal satu objek $x$.
* **Menghubungkan Kategorikal dan Proposisional:** Dari $\forall x(Sx \to Px)$, Kontraposisi Kategorikal (*Semua $\text{non-}P$ adalah $\text{non-}S$*) sejajar langsung dengan Kontraposisi Proposisional ($\neg Px \to \neg Sx$). Sementara itu, **Baroco (`AOO-2`)** bekerja sebagai penerapan Modus Tollens pada satu individu saksi ($Pa \to Ma,\; \neg Ma \vdash \neg Pa$), dengan padanan universalnya berupa **Camestres (`AEE-2`)**.
* **Batas geometris lingkaran:** Untuk $n \ge 4$ kategori, lingkaran sederhana tidak dapat membentuk $2^n$ daerah secara simetris (memerlukan elips atau kurva kompleks), sehingga notasi simbolik ($\forall, \exists$) lebih praktis digunakan.

</details>

## Ringkasan Wajib Ingat

1. **Tiga term wajib konsisten:** Silogisme standar selalu terdiri atas Term Minor ($S$), Term Mayor ($P$), dan Term Tengah ($M$). $M$ hanya muncul di premis dan tidak boleh muncul di kesimpulan.
2. **Urutan gambar Diagram Venn:** Gambar premisnya saja (jangan gambar kesimpulan), kerjakan arsiran (Universal A/E) terlebih dahulu baru tanda `X` (Partikular I/O), dan taruh `X` di garis batas jika posisinya masih meragukan.
3. **Saringan 256 menjadi 15 bentuk valid:** Karena 256 bentuk silogisme standar sudah pasti memiliki 3 term, **Aturan 2 sampai 6** menyaringnya menjadi tepat **15 bentuk valid Boolean**.
4. **Cek cepat 3 pelanggaran paling sering:** Dua premis negatif (invalid), dua premis partikular (invalid), atau Term Tengah ($M$) tidak pernah terdistribusi di kedua premis (invalid).
5. **Aturan 5 dua arah:** Kesimpulan bersifat negatif **jika dan hanya jika** terdapat tepat satu premis negatif.
6. **Gunakan simulator visual:** Uji langsung pola **Barbara**, **Darii**, dan **`AII-2`** di **Lab 1: Simulator Diagram Venn 3 Lingkaran** agar pemahaman visual semakin kuat.

<details>
<summary>Referensi & Lampiran Sumber Modul</summary>

* Transkrip *Think Again II*: `[TA2-20]`, `[TA2-22]`, `[TA2-24]`, `[TA2-25]`.
* [Stanford Encyclopedia of Philosophy (SEP): Aristotle's Logic](https://plato.stanford.edu/entries/aristotle-logic/) (termasuk Seksi 5.4–5.5 tentang reduksi 14 modus).
* [Humanities LibreTexts — 4.11: Establishing Validity](https://human.libretexts.org/Courses/Lumen_Learning/Book%3A_Introduction_to_Philosophy-2_\(Lumen\)/04%3A_Module_2%3A_Logic/04.11%3A_Establishing_Validity)
* [forall x: Calgary (Open Logic Project)](https://forallx.openlogicproject.org/)
* Internet Encyclopedia of Philosophy (IEP): *Critical Thinking* (batas Diagram Venn untuk $n \ge 4$).
* Catatan validasi internal: Seluruh 256 kombinasi silogisme kategorikal telah dienumerasi penuh secara deterministik untuk memverifikasi 15 modus valid Boolean dan 9 modus *existential import*.

</details>