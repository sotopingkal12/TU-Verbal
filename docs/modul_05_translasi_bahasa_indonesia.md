# Modul 5: Translasi Bahasa Indonesia, Entimem, Sorites, dan Silogisme Campuran

Modul ini membantu kamu mengubah kalimat bahasa Indonesia sehari-hari menjadi bentuk logika yang rapi sebelum menarik kesimpulan. Semua langkah disusun berurutan agar mudah diikuti tanpa perlu menghafal rumus.

## 1. Peta Translasi Kata Tugas Bahasa Indonesia

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Bahasa sehari-hari dibuat agar percakapan singkat, bukan agar akurat secara matematis. Kata seperti *"hanya"* atau *"kecuali"* sering membuat pembaca tertukar antara syarat cukup dan syarat perlu. Tabel translasi ini dipakai untuk mengubah kalimat soal menjadi bentuk baku sebelum kamu mencari kesimpulan.

Pada tabel berikut, huruf **$S$** dan **$P$** dipakai sebagai nama himpunan agar tidak tertukar dengan kode tipe proposisi **A, E, I, O**. Untuk kalimat bersyarat, huruf **$P$** dan **$Q$** dipakai sebagai pernyataan.

| Redaksi Khas Soal Bahasa Indonesia | Bentuk Logika Baku | Jebakan Umum yang Harus Dihindari |
| :--- | :--- | :--- |
| **"Semua $S$ adalah $P$"** / **"Setiap $S$ pasti $P$"** | **Tipe A:** $S \subseteq P$ atau $\forall x(Sx \to Px)$ | Jangan dibalik menjadi *"Semua $P$ adalah $S$"*. |
| **"Hanya $S$ yang $P$"** / **"Yang $P$ hanyalah $S$"** | **Tipe A terbalik:** $P \subseteq S$ atau $\forall x(Px \to Sx)$ | *"Hanya pegawai tetap yang boleh ikut diklat"* berarti **Semua peserta diklat adalah pegawai tetap** ($P \to S$), **bukan** semua pegawai tetap ikut diklat. |
| **"Semua $S$ tidak $P$"** / **"Tak satu pun $S$ yang $P$"** | **Tipe E:** $S \cap P = \emptyset$ | Pada soal baku TIU, kalimat ini dibaca sebagai Tipe E (tidak ada satu pun $S$ yang $P$). Jangan tertukar dengan Tipe O (*"Tidak semua $S$ adalah $P$"*). |
| **"Tidak semua $S$ adalah $P$"** / **"Ada $S$ yang bukan $P$"** | **Tipe O:** $S \cap P^c \neq \emptyset$ | Artinya minimal 1 anggota $S$ bukan $P$. Kalimat ini **tidak** berarti semua $S$ bukan $P$, dan **tidak** menjamin ada $S$ yang $P$. |
| **"Sementara $S$ adalah $P$"** / **"Beberapa $S$ adalah $P$"** | **Tipe I:** $S \cap P \neq \emptyset$ | Pada sejumlah soal latihan bahasa Indonesia, kata *"sementara"* di awal kalimat kadang dipakai bermakna *"sebagian"*; selalu periksa konteks kalimat apakah ia berarti *"sebagian"* atau penunjuk waktu. |
| **"$P$ hanya jika $Q$"** | $P \to Q$ | $Q$ adalah syarat perlu. Jika $Q$ terpenuhi, $P$ belum tentu terjadi; jika $Q$ gagal ($\neg Q$), maka $P$ pasti gagal ($\neg P$). |
| **"$P$ tidak terjadi kecuali $Q$"** | $\neg Q \to \neg P \equiv P \to Q$ | Pembacaan minimal: tanpa $Q$, $P$ tidak terjadi. Jangan langsung menyimpulkan bahwa jika $Q$ terjadi maka $P$ pasti terjadi. |

## 2. Reduksi Jumlah Term (Aturan 3 Term Konsisten)

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Silogisme hanya dapat menyambungkan dua premis jika kata penghubungnya (term tengah) memiliki makna yang sama persis. Dalam soal berbahasa alami, satu konsep sering ditulis dengan sinonim atau bentuk ingkaran yang berbeda. Langkah reduksi dipakai agar jumlah term kembali menjadi tiga sehingga aturan silogisme bisa diterapkan.

Ikuti dua langkah berikut secara berurutan:

1. **Samakan istilah yang benar-benar ekuivalen.**
   Ganti sinonim atau bentuk negasi yang cakupannya identik menjadi satu label saja. Contoh yang benar-benar ekuivalen: **"tidak hadir" $\equiv$ "absen"** dan **"bukan anggota" $\equiv$ "non-anggota"**.

   **Peringatan Penting:** Jangan menyamakan dua istilah jika masih ada kemungkinan status tengah di antara keduanya. Sebagai contoh, **JANGAN** menyamakan **"tidak disetujui"** dengan **"ditolak"**, karena berkas yang tidak disetujui bisa saja berstatus *"belum diputuskan"* atau *"ditunda"*. Begitu pula, jangan menyamakan *"server"* dengan *"perangkat jaringan"* karena cakupannya berbeda.

2. **Gunakan Obversi bersama Konversi (Tipe E, I) atau Kontraposisi (Tipe A, O).**
   Obversi mengubah bentuk positif/negatif predikat tanpa mengubah makna kalimat. Setelah istilah disamakan, gunakan Konversi atau Kontraposisi bila perlu agar posisi term tengah bertemu.

   *Contoh penerapan yang sah:*
   * Kalimat awal: *"Tidak ada pegawai yang absen yang menerima tunjangan hadir."* (Tipe E)
   * Samakan istilah: *"absen"* $\equiv$ *"tidak hadir"*.
   * Bentuk setara lewat Obversi: *"Semua pegawai yang tidak hadir adalah orang yang tidak menerima tunjangan hadir."*

## 3. Entimem (Premis Tersirat): Dunia Nyata vs. Aturan Tertutup TIU

**Entimem** adalah argumen yang menghilangkan satu premis atau kesimpulan karena pembicara menganggap pendengar sudah mengetahuinya.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Di percakapan atau debat sehari-hari, kita perlu mencari premis yang disembunyikan untuk menguji apakah asumsi pembicara benar atau lemah. Sebaliknya, pada soal silogisme deduktif TIU CPNS 2026, kita dilarang keras menambahkan asumsi dari pengetahuan luar. Kesimpulan hanya boleh ditarik dari informasi yang tertulis di soal.

**Contoh Aturan Tertutup TIU:**
* Premis 1: *"Semua mobil listrik bebas ganjil-genap."*
* Premis 2: *"Sedan X adalah kendaraan ramah lingkungan."*
* **Kesimpulan:** **Tidak dapat disimpulkan.** Jangan menambahkan asumsi luar bahwa *"semua kendaraan ramah lingkungan adalah mobil listrik"*.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

Dalam kajian logika informal (seperti penjelasan Prof. Walter Sinnott-Armstrong tentang strategi *Fill in Gaps*), argumen dunia nyata sering berbentuk entimem. Contohnya: *"Conoco punya hak sewa, maka Conoco punya hak mengebor."*

Secara struktur murni, argumen itu belum valid sebelum kita menuliskan premis tersiratnya: *"Setiap pemegang hak sewa otomatis memiliki hak mengebor."* Setelah premis tersirat itu ditulis, barulah kita bisa memeriksa apakah premis tersebut benar secara hukum atau tidak.

</details>

## 4. Sorites (Silogisme Berantai 3 Premis atau Lebih)

**Sorites** adalah rangkaian silogisme yang terdiri atas tiga premis atau lebih. Pada soal ujian, urutan premisnya sering diacak dan kadang diselipkan kalimat pengecoh.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Membaca tiga atau empat kalimat panjang sekaligus mudah membebani ingatan jangka pendek. Mengubah tiap kategori menjadi huruf pendek ($X, Y, Z, W$) membantu kamu melihat sambungan antarpremis dengan cepat. Namun, rantai hanya sah jika setiap term penghubung memenuhi syarat distribusi.

Gunakan prosedur 3 langkah berikut:

1. **Beri kode huruf pendek ($X, Y, Z, W$)** pada setiap kategori, lalu pisahkan kalimat pengecoh yang tidak terhubung dengan kalimat lain.
2. **Urutkan rantai dan cek distribusi term tengah** di setiap sambungan. Pastikan tidak ada term tengah yang tidak terdistribusi (*undistributed middle*). Pada Sorites standar, premis *"Sebagian"* hanya boleh berada di awal rantai dan premis negatif hanya boleh di ujung rantai.
3. **Tarik kesimpulan setelah rantai dipastikan sah.** Jika ada 1 premis *"Sebagian"*, kesimpulan harus *"Sebagian"*. Jika ada 1 premis negatif, kesimpulan harus negatif. Jika ada 2 premis *"Sebagian"* atau 2 premis negatif di jalur utama, hubungan ujung ke ujung **tidak dapat disimpulkan**.

**Contoh Kontra-Contoh (Jangan Pakai Pintasan Tanpa Cek Distribusi):**
* Premis (1): Semua $X$ adalah $Y$.
* Premis (2): Sebagian $Y$ adalah $Z$.
* Premis (3): Semua $Z$ adalah $W$.

**Analisis Langkah demi Langkah:**
* **Hubungan $X$ dan $W$:** **Tidak dapat disimpulkan.** Meskipun hanya ada 1 premis partikular dan 0 premis negatif, term tengah $Y$ tidak terdistribusi di premis (1) maupun di premis (2).
* **Catatan Penting Ujian (Kesimpulan Parsial Tetap Sah):** Meskipun hubungan $X$ dan $W$ tidak dapat disimpulkan, premis (2) *"Sebagian $Y$ adalah $Z$"* dan premis (3) *"Semua $Z$ adalah $W$"* **tetap sah** menghasilkan kesimpulan parsial **"Sebagian $Y$ adalah $W$"** (karena term tengah $Z$ terdistribusi di premis 3). Selalu periksa seluruh pilihan jawaban dengan teliti jika opsi kesimpulan parsial ini muncul di soal ujian.

## 5. Silogisme Campuran Khas TIU

Soal TIU sering menggabungkan aturan umum (*Semua...*) dengan fakta satu individu, atau menggabungkan dua kalimat bersyarat yang redaksinya berbeda.

**Pola 1 — Aturan Umum + Fakta Individu (Disjungsi):**
* Premis 1: *"Semua bus listrik koridor utama mengisi daya di depo cepat **atau** memakai tukar baterai."*
* Premis 2: *"Bus X adalah bus listrik koridor utama dan tidak mengisi daya di depo cepat."*
* Langkah 1: Terapkan aturan umum ke Bus X $\to$ Bus X mengisi daya di depo cepat **atau** memakai tukar baterai.
* Langkah 2: Karena Bus X tidak mengisi daya di depo cepat, pilihan pertama gugur.
* **Kesimpulan:** Bus X memakai tukar baterai.

**Pola 2 — Silogisme Hipotetis Campuran (*Jika... maka...* + *Hanya jika*):**
* Premis 1: *"Jika warga mengurus paspor daring ($P$), datanya terverifikasi Dukcapil ($Q$)."* $\to P \to Q$.
* Premis 2: *"Data terverifikasi Dukcapil ($Q$) **hanya jika** ia sudah rekam e-KTP ($R$)."* $\to Q \to R$.
* Langkah: Kedua panah searah ($P \to Q \to R$), sehingga berlaku $P \to R$.
* **Kesimpulan yang sah:** Jika $P$ terjadi, maka $R$ pasti terjadi. Sebaliknya, jika $R$ tidak terjadi ($\neg R$), maka $P$ pasti tidak terjadi ($\neg P$).

## Ringkasan Wajib Ingat

1. Kalimat **"Hanya $S$ yang $P$"** selalu diterjemahkan terbalik menjadi **"Semua $P$ adalah $S$"** ($P \subseteq S$), bukan *"Semua $S$ adalah $P$"*.
2. Kata **"sementara"** di awal kalimat soal latihan kadang bermakna *"sebagian"*, tetapi selalu cek konteks apakah ia berarti *"sebagian"* atau penunjuk waktu.
3. Hanya samakan dua istilah jika cakupannya benar-benar identik (seperti *"tidak hadir"* $\equiv$ *"absen"*). Jangan menyamakan *"tidak disetujui"* dengan *"ditolak"* karena masih ada status *"belum diputuskan"*.
4. Pada soal silogisme deduktif TIU, dilarang mengisi premis tersirat dari pengetahuan luar.
5. Pada Sorites (3+ premis), selalu cek distribusi tiap term tengah. Jika hubungan ujung ke ujung ($X$ ke $W$) tidak dapat disimpulkan, tetap periksa apakah ada **kesimpulan parsial yang sah** dari dua premis lainnya (misalnya *"Sebagian $Y$ adalah $W$"*).

<details>
<summary>Referensi & Lampiran Sumber Modul</summary>

* Transkrip *Think Again I*: `[TA1-28]`, `[TA1-30]`–`[TA1-32]`.
* Transkrip *Think Again II*: `[TA2-13]`, `[TA2-23]`.
* Patrick J. Hurley & Lori Watson, *A Concise Introduction to Logic* (14e), Bab 4.7 dan 5.4–5.7: [Detail Buku di WebAssign](https://www.webassign.net/features/textbooks/hlogic14/details.html?l=publisher).
* Irving M. Copi, *Introduction to Logic*, Bab 7.1–7.6: [Daftar Isi di Library of Congress](https://catdir.loc.gov/catdir/toc/ecip082/2007041752.html).
* Regulasi resmi materi SKD CPNS 2026: [KepmenPANRB No. 674 Tahun 2026](https://casn.pertanian.go.id/berkas/01a217a8-9b51-7758-9154-2bc118959bc9/2026kepmenpanrb674.pdf).

</details>
