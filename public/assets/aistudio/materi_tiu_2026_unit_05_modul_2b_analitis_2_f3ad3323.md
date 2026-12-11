# Modul 2B (Penalaran Analitis Bagian 2): Pengelompokan Bersyarat Kondisional, Matriks Multiatribut & Anggaran, serta Jaringan Rute Berarah

> **Posisi dalam Peta Kurikulum**: Unit 5 dari 6 | **Prasyarat**: Modul 0 (Aksioma Dunia Tertutup & Pendekatan Evaluatif) dan Modul 2A (Sistem Batasan Tertutup, Status Mutlak, & Pola Linear–Melingkar) | **Rujukan Primer**: Keputusan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (KepmenPANRB) Nomor 674 Tahun 2026 (*Kemampuan Verbal — Analitis*), Law School Admission Council (LSAC) *Analytical Reasoning* (*LSAT Disclosure 2024*), serta Bank Soal Terverifikasi *Batch* 11, 15, dan 17.

---

## 1. Kasus Dunia Nyata (*Problem-Centered*): Tiga Tantangan Lanjutan di Dinas Dukcapil

Pada Modul 2A, Anda telah menyelesaikan dua persoalan posisi di **Dinas Kependudukan dan Pencatatan Sipil (Dukcapil)** kabupaten, yaitu menyusun jadwal piket harian berbasis urutan linear dan memetakan kursi rapat meja bundar secara presisi. Namun, begitu jam operasional kantor berjalan lebih jauh, kepala dinas menghadapkan Anda pada tiga keputusan struktural baru yang sama sekali tidak berbentuk barisan kursi ataupun lingkaran meja:

1. **Pembagian Gugus Tugas Bersyarat Kondisional**: Lima pegawai harus dibagi ke dua unit kerja—**Tim Jemput Bola** dan **Tim Loket Tetap**—di bawah **syarat dan batasan** yang saling mengait (*"Jika pegawai A ditugaskan ke Tim Jemput Bola, pegawai B dan C keduanya wajib menjaga Tim Loket Tetap"*). Satu mutasi kecil memicu efek domino ke seluruh tim.
2. **Pemilihan Perangkat Multiatribut & Pagu Anggaran Terbatas**: Dinas harus memilih satu vendor mesin cetak Kartu Tanda Penduduk elektronik (KTP-el) yang memenuhi tiga fitur wajib **tanpa** fitur langganan berbayar yang dilarang, lalu menentukan kombinasi pengadaan modul dengan batas anggaran maksimal yang ketat dan syarat keterkaitan antarpaket.
3. **Alur Distribusi Berkas Satu Arah Antarpos**: Berkas akta kependudukan mengalir satu arah dari Loket Masuk menuju Ruang Arsip melalui beberapa meja verifikasi, perekaman, dan tanda tangan tanpa boleh kembali ke meja yang sama. Kepala dinas menanyakan berapa banyak pilihan jalur pemrosesan berbeda yang tersedia dan berapa jumlah meja maksimal yang dapat dilalui satu berkas.

Ketiga situasi ini masih berdiri di atas **asumsi dunia tertutup** yang sama dengan Modul 2A—seluruh informasi yang relevan hadir eksplisit dalam **premis**, dan setiap **kesimpulan** sah bersifat pasti secara deduktif. Perbedaannya terletak pada **struktur relasi** antarentitas: bukan lagi posisi fisik pada garis atau lingkaran, melainkan hubungan implikasi kondisional, irisan atribut dan batasan biaya, serta konektivitas simpul pada jaringan satu arah. Tanpa perangkat representasi yang tepat untuk ketiga struktur ini, pemelajar akan terjebak menguji satu per satu kemungkinan secara acak hingga kehabisan waktu di layar *Computer Assisted Test* (CAT) Badan Kepegawaian Negara (BKN).

---

## 2. Aktivasi & Pembongkaran Miskonsepsi Populer (*Activation*)

Sebelum membedah masing-masing struktur secara formal, kita perlu membongkar empat kebiasaan keliru yang paling sering menjatuhkan peserta Tes Intelegensia Umum (TIU) pada soal Penalaran Analitis tingkat lanjut. Keempat miskonsepsi berikut berakar pada intuisi harian yang tampak masuk akal, tetapi melanggar **validitas deduktif**.

Tabel berikut merangkum empat jebakan intuisi utama beserta koreksi logis yang wajib Anda pegang sepanjang Modul 2B.

| No. | Miskonsepsi Populer (Intuisi Keliru) | Mengapa Keliru Secara Deduktif | Prinsip Korektif di Dunia Tertutup |
| :--- | :--- | :--- | :--- |
| **1** | Menganggap *"Jika $P$, terjadi $Q$"* otomatis berarti *"Jika tidak $P$, tidak terjadi $Q$"* (invers) atau *"Jika $Q$, terjadi $P$"* (konvers). | Implikasi $P \rightarrow Q$ hanya melarang keadaan $P$ benar sementara $Q$ salah; saat $P$ salah, $Q$ tetap boleh benar ataupun salah. | Satu-satunya bentuk ekuivalen yang pasti sah adalah **kontraposisi** ($\neg Q \rightarrow \neg P$), bukan invers ataupun konvers. |
| **2** | Salah menegasi syarat gabungan *"keduanya harus di Tim B"* menjadi *"keduanya tidak di Tim B"*. | Untuk menggugurkan pernyataan *"B dan C keduanya di Tim B"*, cukup **salah satu** saja yang tidak berada di Tim B. | Gunakan **Hukum De Morgan**: $\neg(B \land C) \equiv \neg B \lor \neg C$ (kata **dan** berubah menjadi **atau** saat dinegasikan). |
| **3** | Pada soal matriks fitur atau anggaran, langsung mencoba kombinasi secara acak dari opsi pertama tanpa menyaring batasan terketat. | Pencobaan acak membuang waktu pada kandidat yang sejak awal melanggar fitur larangan (*"tanpa X"*) atau melampaui batas anggaran minimum. | Terapkan **saringan eksklusif** (*buang fitur terlarang lebih dulu*) dan **pemangkasan biaya (*pruning*)** untuk langsung mengeliminasi kandidat mustahil. |
| **4** | Menghitung jumlah jalur atau jalur terpanjang pada rute berarah dengan cara menelusuri panah secara acak di kepala. | Penelusuran acak hampir selalu menghasilkan penghitungan ganda (*double counting*) atau melewatkan satu cabang persimpangan. | Ubah rute menjadi graf berarah satu arah dan gunakan **metode penjumlahan simpul (*node-sum counting*)** serta **panjang maksimal bertahap**. |

Memahami keempat jebakan tersebut memberi kita landasan untuk masuk ke tiga pilar utama Modul 2B secara berurutan: pengelompokan bersyarat kondisional (Bagian 3), matriks multiatribut dan evaluasi kombinasi anggaran (Bagian 4), serta jaringan rute berarah (Bagian 5).

---

## 3. Pilar 1: Pengelompokan Bersyarat Kondisional, Kontraposisi, & Implikasi Berantai (*Demonstration*)

Dalam soal pengelompokan (*grouping*) atau pembagian tim, setiap entitas umumnya ditempatkan ke dalam salah satu dari dua kelompok yang saling meniadakan—misalnya Tim A atau Tim B, Tim Lapangan atau Tim Administrasi, serta Tim Jemput Bola atau Tim Loket Tetap. Karena sifatnya biner (*biner eksklusif*), ketidakberadaan suatu entitas di kelompok pertama secara otomatis memaksanya masuk ke kelompok kedua ($\neg(X \in A) \equiv X \in B$).

### 3.1. Hukum Kontraposisi dan Hukum De Morgan

Senjata terpenting pada soal pengelompokan adalah **kontraposisi (*contraposition*)**—penerapan langsung dari kaidah deduktif *modus tollens*. Setiap aturan bersyarat berbentuk:

$$P \rightarrow Q$$

memiliki pasangan ekuivalen logis yang selalu memiliki nilai kebenaran identik:

$$\neg Q \rightarrow \neg P$$

Artinya, jika syarat sebab ($P$) memaksa akibat ($Q$) terjadi, ketiadaan akibat ($\neg Q$) pasti memaksa ketiadaan sebab ($\neg P$). Sebaliknya, jika $P$ tidak terjadi ($\neg P$), aturan $P \rightarrow Q$ berhenti bekerja (*vacuously true*) dan tidak memaksa apa pun atas $Q$.

Pada soal Calon Pegawai Negeri Sipil (CPNS) 2026, bagian akibat ($Q$) sering kali berbentuk konjungsi dua orang sekaligus, misalnya *"Jika $A$ di Tim J, $B$ dan $C$ keduanya wajib di Tim L"* ($A \in J \rightarrow (B \in L \land C \in L)$). Saat Anda membalik aturan ini menjadi kontraposisi, **Hukum De Morgan** wajib diterapkan agar tidak terjebak miskonsepsi kedua:

$$\neg(B \in L \land C \in L) \equiv (B \notin L) \lor (C \notin L) \equiv (B \in J) \lor (C \in J)$$

Dengan demikian, kontraposisi sahnya berbunyi: **jika $B$ masuk Tim J *atau* $C$ masuk Tim J (cukup salah satu saja!), $A$ wajib masuk Tim L** ($(B \in J \lor C \in J) \rightarrow A \in L$).

### 3.2. Implikasi Berantai & Pemicu Kuota Kelompok

Dua atau lebih aturan kondisional dapat disambungkan menjadi **implikasi berantai (*chained implications*)** apabila akibat dari aturan pertama menjadi pemicu bagi aturan kedua atau kontraposisinya. Selain itu, perhatikan **syarat kuota atau ketimpangan jumlah** (misalnya *"jumlah pegawai di Tim Lapangan lebih banyak daripada di Tim Administrasi"* pada total 9 orang). Pada total 9 pegawai, ketimpangan itu langsung menerjemahkan dirinya menjadi batas matematis tegas: Tim Lapangan minimal berisi **5 orang** dan Tim Administrasi maksimal berisi **4 orang**. Setiap hipotesis penempatan yang memaksa 5 orang atau lebih masuk ke Tim Administrasi seketika berstatus *Pasti Salah*.

### 3.3. Demonstrasi Kasus Dukcapil: Gugus Tugas Jemput Bola vs. Loket Tetap

Perhatikan bagaimana kontraposisi, Hukum De Morgan, dan implikasi berantai bekerja serentak pada kasus lima pegawai Dukcapil (`A, B, C, D, E`) yang dibagi ke **Tim Jemput Bola (`J`)** dan **Tim Loket Tetap (`L`)**:

* **Aturan 1**: $A \in J \rightarrow (B \in L \land C \in L)$. Kontraposisi sah (via De Morgan): $(B \in J \lor C \in J) \rightarrow A \in L$.
* **Aturan 2**: $D \in L \rightarrow C \in J$. Kontraposisi sah: $C \in L \rightarrow D \in J$.
* **Aturan 3**: Paling sedikit satu di antara $D$ atau $E$ berada di `L` ($D \in L \lor E \in L$). Bentuk implikasi ekuivalen (*material implication*, karena sifat biner eksklusif): $D \in J \rightarrow E \in L$ (dengan kontraposisinya $E \in J \rightarrow D \in L$).

Sekarang gabungkan ketiga aturan itu menjadi satu **rantai deduksi**:

1. **Arah Maju dari $A \in J$**:
   $$A \in J \xrightarrow{\text{Aturan 1}} (B \in L \land C \in L) \xrightarrow{\text{Kontraposisi Aturan 2}} D \in J \xrightarrow{\text{Implikasi Aturan 3}} E \in L$$
   Hanya dengan menguji satu keadaan $A \in J$, seluruh empat pegawai lain terkunci seketika menjadi satu-satunya konfigurasi `J = {A, D}` dan `L = {B, C, E}`.
2. **Arah Maju dari $D \in L$**:
   $$D \in L \xrightarrow{\text{Aturan 2}} C \in J \xrightarrow{\text{Kontraposisi Aturan 1}} A \in L$$
   Di sini tampak jelas bahwa $A$ dan $D$ **tidak mungkin** ditempatkan secara bersamaan sehingga $D \in L$ sementara $A \in J$. Setiap kali $D \in L$, $A$ pasti berada di `L` pula (walaupun $B$ dan $E$ masih bebas).

Melalui pengubahan aturan menjadi pasangan implikasi dan kontraposisi sejak detik pertama, Anda tidak perlu lagi menebak kombinasi satu demi satu; struktur rantai langsung memaksa entitas ke tempatnya masing-masing.

---

## 4. Pilar 2: Matriks Multiatribut & Evaluasi Kombinasi Anggaran (*Demonstration*)

Setelah menguasai relasi kondisional pada pembagian tim, kita beralih ke pola kedua yang sangat relevan dengan pekerjaan analisis kebijakan aparatur sipil negara (ASN): memilih satu kandidat terbaik dari beberapa opsi yang memiliki banyak fitur sekaligus (**matriks multiatribut**), serta menyusun paket kombinasi keputusan di bawah batas anggaran (**evaluasi kombinasi anggaran**).

### 4.1. Matriks Multiatribut: Strategi Saringan Eksklusif

Pada soal matriks multiatribut, setiap opsi (misalnya vendor, paket kursus, atau jenis layanan) dipetakan terhadap beberapa atribut biner (*ada* / *tidak ada*). Kesalahan pemula adalah menggambar tabel lengkap seluruh kolom sebelum membaca pertanyaan. Untuk kecepatan CAT BKN, terapkan **Strategi Saringan Eksklusif Tiga Langkah**:

1. **Saring Atribut Terlarang (*"tanpa X"*) Lebih Dahulu**: Jika kebutuhan menyatakan *"tanpa fitur X"*, langsung coret seluruh kandidat yang memiliki fitur X. Langkah ini biasanya langsung membuang 40%–50% opsi dalam 5 detik.
2. **Saring Atribut Wajib Paling Sempit**: Di antara fitur yang wajib ada, cari fitur yang paling banyak ditolak atau paling sedikit pemiliknya, lalu coret kandidat yang tidak memilikinya.
3. **Verifikasi Silang Kandidat Tersisa**: Pastikan satu kandidat terakhir benar-benar memiliki seluruh fitur wajib dan bersih dari fitur terlarang.

Mari kita uji pada kasus **pengadaan mesin cetak KTP-el Dukcapil** dengan empat vendor (`V1, V2, V3, V4`). Aturannya: fitur Cetak Cepat ada di semua vendor; Koneksi Luring tidak ada di `V1` dan `V3` (ada di `V2` dan `V4`); Garansi 3 Tahun hanya ada di `V2` dan `V3`; serta Langganan *Cloud* Wajib hanya ada di `V1` dan `V4`. Dukcapil membutuhkan tepat Cetak Cepat, Koneksi Luring, dan Garansi 3 Tahun **tanpa** Langganan *Cloud* Wajib.

Tabel berikut memperlihatkan matriks lengkap beserta urutan pencoretan cepat (*Saringan 1* hingga *Saringan 2*).

| Vendor | Cetak Cepat (Wajib) | Koneksi Luring (Wajib) | Garansi 3 Tahun (Wajib) | Langganan *Cloud* (Dilarang) | Status Saringan |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **V1** | Ya | Tidak | Tidak | **Ya** | Gugur di Saringan 1 (punya fitur terlarang) |
| **V2** | Ya | Ya | Ya | Tidak | **Lolos 100% (Kandidat Tepat)** |
| **V3** | Ya | **Tidak** | Ya | Tidak | Gugur di Saringan 2 (tanpa Koneksi Luring) |
| **V4** | Ya | Ya | Tidak | **Ya** | Gugur di Saringan 1 (punya fitur terlarang) |

Hanya dengan dua saringan berurutan (membuang `V1, V4` karena fitur terlarang, lalu membuang `V3` karena ketiadaan Koneksi Luring), `V2` langsung teridentifikasi tanpa harus memeriksa kolom Cetak Cepat yang dimiliki semua vendor.

### 4.2. Evaluasi Kombinasi Anggaran: *Pruning* Biaya & Paksa Implikasi

Pada soal evaluasi kombinasi anggaran, Anda diminta memilih tepat $k$ item dari $n$ usulan dengan total biaya tidak melebihi pagu $B$, ditambah aturan kondisional antaritem. Jumlah seluruh kombinasi $\binom{n}{k}$ bisa terlihat besar, tetapi **pemangkasan (*pruning*)** segera menciutkannya menjadi 2–3 kombinasi sah:

1. **Uji Item Termahal Bersama Syaratnya**: Ambil item paling mahal, pasangkan dengan item yang wajib menyertainya (jika ada) dan item termurah yang tersisa untuk mencapai $k$ item. Jika biaya minimumnya saja sudah melampaui pagu $B$—atau melanggar syarat *"paling sedikit satu dari..."*—item termahal tersebut **mustahil terpilih** dan langsung dicoret dari semesta.
2. **Uji Batas Implikasi ($P \rightarrow Q$)**: Setiap kali Anda menyertakan $P$, langsung kunci $Q$ masuk ke keranjang dan jumlahkan biayanya lebih dulu.
3. **Daftar Seluruh Kombinasi Sah & Baca Irisannya**: Setelah ruang solusi sah menyusut menjadi himpunan kecil $S$, barulah Anda menjawab pertanyaan *Pasti Benar* (item yang muncul di **semua** anggota $S$) atau *Pasti Salah* (item yang tidak muncul di satu pun anggota $S$).

Perhatikan penerapannya pada kasus **pemilihan tepat 2 dari 4 modul pengadaan Dukcapil** dengan pagu maksimal **Rp70 juta**: Modul P (Rp45 juta), Modul Q (Rp35 juta), Modul R (Rp30 juta), dan Modul S (Rp20 juta). Aturannya: (1) Jika P dipilih, S wajib dipilih ($P \rightarrow S$); dan (2) paling sedikit satu di antara Q atau R harus dipilih ($Q \lor R$).

* **Langkah *Pruning* Item Termahal (`P`)**: Jika `P` dipilih, aturan (1) memaksa `S` ikut terpilih sehingga kedua slot langsung penuh (`{P, S}` = Rp65 juta). Meski biayanya memenuhi pagu, kombinasi `{P, S}` tidak memuat `Q` maupun `R` sehingga melanggar aturan (2). Akibatnya, **`P` mustahil terpilih** pada kombinasi sah mana pun.
* **Pencacahan Sisa Semesta `{Q, R, S}` (pilih 2)**:
  * `{Q, R}` = Rp35 juta + Rp30 juta = Rp65 juta ($\le$ Rp70 juta, memuat Q dan R) → **SAH**.
  * `{Q, S}` = Rp35 juta + Rp20 juta = Rp55 juta ($\le$ Rp70 juta, memuat Q) → **SAH**.
  * `{R, S}` = Rp30 juta + Rp20 juta = Rp50 juta ($\le$ Rp70 juta, memuat R) → **SAH**.

Ruang solusi sah tepat terdiri atas tiga paket (`{Q, R}`, `{Q, S}`, `{R, S}`). Tidak ada satu modul pun yang wajib muncul di ketiganya, tetapi kita dapat menyimpulkan secara pasti bahwa **`P` tidak mungkin terpilih** (*Pasti Salah*). Setelah menguasai penyaringan fitur dan pemangkasan anggaran pada himpunan item, kini kita masuk ke pilar terakhir Modul 2B yang memetakan pergerakan fisik antarpos pada jaringan satu arah.

---

## 5. Pilar 3: Jaringan Rute Berarah (*Directed Acyclic Graph* / DAG) (*Demonstration*)

Pola ketiga yang rutin muncul pada kisi-kisi Penalaran Analitis adalah **jaringan rute berarah (*directed network*)**: seorang kurir, petugas lapangan, atau berkas dinas bergerak satu arah dari satu simpul awal (*source*) menuju simpul tujuan (*sink*) tanpa pernah mengunjungi simpul yang sama lebih dari satu kali. Catatan notasi: pada bagian ini, simbol panah `→` menyatakan **busur arah fisik** dari satu pos menuju pos berikutnya (berbeda dari simbol implikasi logika kondisional di Bagian 3).

Hampir seluruh soal jaringan rute pada CAT BKN membentuk **graf berarah nonsiklis (*Directed Acyclic Graph* / DAG)**, yakni graf dengan panah satu arah yang selalu maju tanpa putaran balik. Sifat nonsiklis (*acyclic*) inilah yang menjadi prasyarat mutlak agar **urutan topologis** (barisan simpul yang membuat seluruh panah mengarah maju) selalu tersedia, sehingga kedua rumus bertahap berikut dijamin 100% tepat.

### 5.1. Metode Penjumlahan Simpul (*Node-Sum Counting*) untuk Menghitung Total Jalur

Untuk menghitung banyaknya pilihan jalur berbeda dari simpul awal $S$ menuju simpul tujuan $T$:

1. Urutkan simpul dari awal hingga akhir mengikuti arah panah (urutan topologis, sehingga semua panah mengarah dari kiri ke kanan).
2. Tulis angka **`1`** pada simpul awal $S$ (ada tepat 1 cara untuk berada di titik awal).
3. Untuk setiap simpul berikutnya $X$, **jumlahkan angka dari seluruh simpul yang panahnya masuk langsung ke $X$**:
   $$J(X) = \sum_{Y \rightarrow X} J(Y)$$
4. Angka yang tertulis pada simpul tujuan $T$ adalah **total persis seluruh jalur sah** dari $S$ ke $T$, dijamin tanpa ada satu jalur pun yang terlewat atau terhitung ganda.

### 5.2. Metode Panjang Maksimal Bertahap (*Longest-Path*) untuk Jumlah Pos Maksimal

Untuk mencari **jumlah maksimal pos/simpul** (termasuk pos awal dan pos akhir) yang dapat dilewati dalam satu perjalanan tanpa pengulangan:

1. Tulis angka **`1`** pada simpul awal $S$ (baru 1 pos dilewati, yaitu $S$ sendiri).
2. Untuk setiap simpul berikutnya $X$, ambil **nilai terbesar** dari seluruh simpul pendahulu yang panahnya masuk ke $X$, lalu **tambahkan 1**:
   $$L(X) = 1 + \max_{Y \rightarrow X} L(Y)$$
3. Angka yang tertulis pada simpul tujuan $T$ adalah jumlah pos maksimal yang dapat ditempuh dalam sekali perjalanan.

### 5.3. Demonstrasi Kasus Dukcapil: Alur Satu Arah Berkas Akta (6 Meja)

Di kantor Dukcapil, berkas akta mengalir satu arah dari **Loket Masuk (`M`)** menuju **Ruang Arsip (`Z`)** melalui **Meja Verifikasi (`V`)**, **Meja Registrasi (`K`)**, **Meja Perekaman (`R`)**, dan **Meja Tanda Tangan (`T`)** dengan jalur: `M → {V, K}`, `V → {R, T}`, `K → {R, Z}`, `R → {T, Z}`, serta `T → {Z}`.

Tabel berikut memperlihatkan penerapan serentak metode **Penjumlahan Simpul ($J$)** dan **Panjang Maksimal Bertahap ($L$)** dari kiri ke kanan mengikuti urutan topologis `M, V, K, R, T, Z`.

| Simpul | Panah Masuk Dari | Hitungan Total Jalur $J(X)$ | Hitungan Jumlah Meja Maksimal $L(X)$ |
| :---: | :---: | :--- | :--- |
| **`M`** | *(titik awal)* | $J(M) = 1$ | $L(M) = 1$ |
| **`V`** | `M` | $J(V) = J(M) = 1$ | $L(V) = 1 + L(M) = 2$ |
| **`K`** | `M` | $J(K) = J(M) = 1$ | $L(K) = 1 + L(M) = 2$ |
| **`R`** | `V`, `K` | $J(R) = J(V) + J(K) = 1 + 1 = 2$ | $L(R) = 1 + \max(2, 2) = 3$ |
| **`T`** | `V`, `R` | $J(T) = J(V) + J(R) = 1 + 2 = 3$ | $L(T) = 1 + \max(2, 3) = 4$ |
| **`Z`** | `K`, `R`, `T` | **$J(Z) = J(K) + J(R) + J(T) = 1 + 2 + 3 = 6$ jalur** | **$L(Z) = 1 + \max(2, 3, 4) = 5$ meja** |

Jika diverifikasi secara manual, keenam jalur sah tersebut adalah `M–V–R–T–Z` (5 meja, terpanjang), `M–K–R–T–Z` (5 meja, terpanjang), `M–V–R–Z` (4 meja), `M–V–T–Z` (4 meja), `M–K–R–Z` (4 meja), dan `M–K–Z` (3 meja). Hasilnya cocok 100% dengan tabel di atas, namun metode simpul menyelesaikannya dalam waktu kurang dari 20 detik tanpa risiko lupa mencatat satu cabang. Dengan ketiga pilar Modul 2B kini terkuasai secara utuh pada kasus Dukcapil, saatnya kita menguji ketajaman alat-alat tersebut pada enam soal CPNS 2026 terverifikasi.

---

## 6. Aplikasi Terbimbing (*Application*): *Worked Examples* & *Faded Worked Examples*

Sekarang kita terapkan ketiga pilar Modul 2B pada enam soal terverifikasi dari Bank Soal CPNS 2026 (*Batch* 11, 15, dan 17). Tiga soal pertama dibedah secara tuntas (*Worked Examples*), lalu tiga soal berikutnya berfungsi sebagai latihan terpandu memudar (*Faded Worked Examples*) untuk menguji kemandirian Anda.

### 6.1. Contoh Terpandu Penuh 1 (*Worked Example*) — Kontraposisi & De Morgan pada Pembagian 2 Tim (`ANL-23`)

Perhatikan bagaimana hukum kontraposisi dan Hukum De Morgan mengunci jawaban dalam empat langkah ringkas pada soal terverifikasi **`ANL-23`** (Bank Soal *Batch* 11):

> **Premis**: Tujuh analis kebijakan—P1, P2, P3, P4, P5, P6, dan P7—dibagi ke dalam dua tim kerja, yaitu Tim A dan Tim B. Setiap analis masuk ke tepat satu tim dengan ketentuan:
> * Jika P7 masuk Tim A, maka P1 dan P3 keduanya harus masuk Tim B.
> * Jika P1 masuk Tim A, maka P2 dan P3 keduanya harus masuk Tim B.
> * Jika P4 masuk Tim B, maka P3 dan P5 keduanya harus masuk Tim A.
> * Paling sedikit satu di antara P5 atau P6 harus masuk Tim B.
>
> **Pertanyaan**: Jika P3 dan P4 masuk ke tim yang sama, pernyataan manakah yang pasti benar?
> A. P2 berada di tim yang sama dengan P4.
> B. P3 berada di tim yang berbeda dengan P6.
> C. P1 berada di tim yang sama dengan P7.
> D. P5 berada di tim yang sama dengan P6.
> E. P2 berada di tim yang berbeda dengan P7.

**Langkah Bedah Sistematis**:

1. **Terjemahkan Aturan beserta Kontraposisinya**:
   * Aturan 1: $P7 \in A \rightarrow (P1 \in B \land P3 \in B)$. Kontraposisi (via De Morgan): $(P1 \in A \lor P3 \in A) \rightarrow P7 \in B$.
   * Aturan 2: $P1 \in A \rightarrow (P2 \in B \land P3 \in B)$. Kontraposisi (via De Morgan): $(P2 \in A \lor P3 \in A) \rightarrow P1 \in B$.
   * Aturan 3: $P4 \in B \rightarrow (P3 \in A \land P5 \in A)$.
   * Aturan 4: $P5 \in B \lor P6 \in B$.
2. **Aktifkan Kondisi Tambahan Soal (*P3 dan P4 di tim yang sama*)**:
   * Mungkinkah P3 dan P4 keduanya di Tim B? Tidak mungkin, sebab Aturan 3 menyatakan bila $P4 \in B$, P3 wajib berada di Tim A (kontradiksi).
   * Karena hanya ada dua tim, **P3 dan P4 pasti sama-sama masuk Tim A** ($P3 \in A \land P4 \in A$).
3. **Picu Kontraposisi Aturan 1 dan Aturan 2 dari Fakta $P3 \in A$**:
   * Karena $P3 \in A$, syarat $(P1 \in A \lor P3 \in A)$ terpenuhi, sehingga kontraposisi Aturan 1 langsung memaksa **$P7 \in B$**.
   * Karena $P3 \in A$, syarat $(P2 \in A \lor P3 \in A)$ juga terpenuhi, sehingga kontraposisi Aturan 2 langsung memaksa **$P1 \in B$**.
   * Akibatnya, pada seluruh kombinasi sah (6 dari 6 susunan sah, karena `P2` bebas di A/B [2 pilihan] dan pasangan `(P5, P6)` memiliki 3 pilihan sah yang memenuhi Aturan 4, yaitu `(A, B)`, `(B, A)`, atau `(B, B)` → $2 \times 3 = 6$ solusi), **P1 dan P7 selalu bersama-sama di Tim B**.
4. **Verifikasi Lima Opsi**:
   * **Opsi C tepat (*Pasti Benar*)**: P1 dan P7 selalu di Tim B pada seluruh 6 kombinasi sah.
   * Opsi A dan E hanya *Mungkin Benar (kontingen)* karena P2 bebas di Tim A maupun Tim B.
   * Opsi B dan D juga *Mungkin Benar (kontingen)* karena P6 boleh di Tim A selama P5 di Tim B, dan `(P5, P6)` boleh berbeda tim.

### 6.2. Contoh Terpandu Penuh 2 (*Worked Example*) — Evaluasi Kombinasi Anggaran dengan *Pruning* (`ANL-24`)

Sekarang kita terapkan pemangkasan biaya (*pruning*) pada soal terverifikasi **`ANL-24`** (Bank Soal *Batch* 11):

> **Premis**: Sebuah pemerintah daerah harus memilih tepat 3 dari 5 usulan proyek dengan total anggaran tidak melebihi Rp10 miliar. Biaya tiap proyek: Proyek A (Rp4 miliar), Proyek B (Rp5 miliar), Proyek C (Rp3 miliar), Proyek D (Rp6 miliar), dan Proyek E (Rp2 miliar). Batasan pemilihannya:
> * Jika Proyek D dipilih, maka Proyek B tidak boleh dipilih.
> * Jika Proyek A dipilih, maka Proyek E wajib dipilih.
> * Paling sedikit satu di antara Proyek B atau Proyek C harus dipilih.
>
> **Pertanyaan**: Manakah proyek yang pasti terpilih dalam setiap kombinasi keputusan yang sah?
> A. Proyek A dan Proyek B
> B. Proyek B dan Proyek E
> C. Proyek C dan Proyek D
> D. Proyek C dan Proyek E
> E. Proyek A dan Proyek C

**Langkah Bedah Sistematis**:

1. **Lakukan *Pruning* pada Proyek Termahal (`D` = Rp6 miliar)**:
   * Jika `D` (Rp6 miliar) dipilih, sisa pagu untuk 2 proyek lain hanyalah $10 - 6 = \text{Rp4 miliar}$.
   * Dua proyek termurah selain `D` adalah `E` (Rp2 miliar) dan `C` (Rp3 miliar), yang jumlahnya sudah Rp5 miliar ($\text{total } \{C, D, E\} = \text{Rp11 miliar} > \text{Rp10 miliar}$).
   * Tanpa perlu memeriksa aturan lain, **`D` mustahil terpilih** pada kombinasi mana pun. Opsi C langsung gugur!
2. **Cacah Seluruh Kombinasi 3 Proyek dari Sisa `{A(4), B(5), C(3), E(2)}`** (hanya $\binom{4}{3} = 4$ kemungkinan):
   * `{A, B, C}` = $4 + 5 + 3 = \text{Rp12 miliar}$ → Gugur (melebihi pagu Rp10 miliar dan melanggar $A \rightarrow E$).
   * `{A, B, E}` = $4 + 5 + 2 = \text{Rp11 miliar}$ → Gugur (melebihi pagu Rp10 miliar).
   * `{A, C, E}` = $4 + 3 + 2 = \text{Rp9 miliar}$ ($\le \text{Rp10 miliar}$; memuat E untuk memenuhi $A \rightarrow E$; memuat C untuk memenuhi $B \lor C$) → **SAH**.
   * `{B, C, E}` = $5 + 3 + 2 = \text{Rp10 miliar}$ ($\le \text{Rp10 miliar}$; tidak memuat A sehingga $A \rightarrow E$ terpenuhi; memuat B dan C) → **SAH**.
3. **Ambil Irisan Ruang Solusi Sah**:
   * Hanya ada 2 kombinasi sah: `{A, C, E}` dan `{B, C, E}`.
   * Proyek yang hadir di **kedua** kombinasi sah tersebut adalah **Proyek C dan Proyek E** → **Opsi D tepat**. Opsi A mustahil bersama, Opsi B gugur pada `{A, C, E}`, Opsi C memuat D yang mustahil, dan Opsi E gugur pada `{B, C, E}`.

### 6.3. Contoh Terpandu Penuh 3 (*Worked Example*) — Jaringan Rute Berarah: Panjang Maksimal (`ANL-25`)

Mari kita praktikkan metode **Panjang Maksimal Bertahap ($L$)** pada soal terverifikasi **`ANL-25`** (Bank Soal *Batch* 15):

> **Premis**: Seorang kurir berjalan satu kali dari gerbang masuk (Pos P) menuju gerbang keluar (Pos V) tanpa melewati pos yang sama lebih dari satu kali. Jalur satu arah antarpos adalah sebagai berikut:
> * Dari Pos P terdapat jalur menuju Pos Q dan Pos R.
> * Dari Pos Q terdapat jalur menuju Pos R dan Pos S.
> * Dari Pos R terdapat jalur menuju Pos T.
> * Dari Pos S terdapat jalur menuju Pos T dan Pos V.
> * Dari Pos T terdapat jalur menuju Pos U, lalu dari Pos U menuju Pos V.
>
> **Pertanyaan**: Berapa jumlah maksimal pos (termasuk Pos P dan Pos V) yang dapat dilewati kurir dalam sekali perjalanan?
> A. 4 pos
> B. 6 pos
> C. 7 pos
> D. 3 pos
> E. 5 pos

**Langkah Bedah Sistematis**:

1. **Susun Urutan Topologis Simpul (Seluruh Panah Mengarah Maju)**:
   Urutan topologis simpul adalah `P, Q, R, S, T, U, V` (jalur utama `P → Q → {R, S} → T → U → V`, ditambah dua jalan pintas `P → R` dan `S → V`). Tidak ada panah antara `R` dan `S` sehingga keduanya tidak pernah bisa dilewati bersama dalam satu perjalanan.
2. **Hitung $L(X) = 1 + \max_{Y \rightarrow X} L(Y)$ Secara Bertahap**:
   * $L(P) = 1$
   * $L(Q) = 1 + L(P) = 2$
   * $L(R) = 1 + \max(L(P), L(Q)) = 1 + \max(1, 2) = 3$ (lewat `P → Q → R`)
   * $L(S) = 1 + L(Q) = 1 + 2 = 3$ (lewat `P → Q → S`)
   * $L(T) = 1 + \max(L(R), L(S)) = 1 + \max(3, 3) = 4$
   * $L(U) = 1 + L(T) = 1 + 4 = 5$
   * $L(V) = 1 + \max(L(S), L(U)) = 1 + \max(3, 5) = \mathbf{6\text{ pos}}$.
3. **Verifikasi Jalur & Gugurkan Pengecoh**:
   * Dua jalur terpanjang sama-sama melewati **6 pos**: `P → Q → R → T → U → V` dan `P → Q → S → T → U → V` → **Opsi B tepat**.
   * Opsi C (7 pos) mustahil karena `R` dan `S` tidak saling terhubung. Opsi A (4 pos, jalur `P–Q–S–V`) dan Opsi E (5 pos, jalur `P–R–T–U–V`) bukan panjang maksimal, sedangkan Opsi D (3 pos) bahkan lebih pendek dari jalur terpendek.

### 6.4. Latihan Terpandu Memudar (*Faded Worked Examples*) — Uji Mandiri Tiga Pola (`ANL-30`, `ANL-42`, & `ANL-41`)

Uji penguasaan Anda pada tiga pola Modul 2B dengan panduan yang memudar secara bertahap dari 3 langkah (Kasus A dan B) menjadi 2 langkah (Kasus C). Selesaikan sketsa Anda sendiri sebelum membuka **Kunci Verifikasi Mandiri** di bawah garis pemisah.

#### Kasus A — Pembagian 2 Komisi dengan Ketimpangan Kuantitas (`ANL-30`, *Batch* 15)

> **Premis**: Tujuh anggota dewan—J, K, L, M, R, T, dan W—dibagi ke dalam tepat satu dari dua komisi, yaitu Komisi I atau Komisi II, dengan aturan:
> * Jika W di Komisi I, maka J dan L keduanya harus di Komisi II.
> * Jika J di Komisi I, maka K dan L keduanya harus di Komisi II.
> * Jika M di Komisi II, maka L dan R keduanya harus di Komisi I.
> * Paling sedikit satu di antara R atau T harus berada di Komisi II.
>
> **Pertanyaan**: Jika jumlah anggota di Komisi I lebih banyak daripada di Komisi II, pernyataan manakah yang mungkin benar?
> A. J ditempatkan di Komisi I.
> B. M ditempatkan di Komisi II.
> C. W ditempatkan di Komisi I.
> D. K ditempatkan di Komisi II.
> E. R dan T keduanya ditempatkan di Komisi II.

**Panduan Uji Mandiri (Kasus A)**:

1. Terjemahkan syarat *"Komisi I lebih banyak daripada Komisi II"* pada total 7 anggota menjadi batas minimal Komisi I dan batas maksimal Komisi II.
2. Ingat status *Mungkin Benar*: uji setiap opsi yang memicu aturan kondisional (beserta kontraposisinya) terhadap batas kuota maksimal Komisi II untuk menggugurkan opsi yang langsung memaksa terlalu banyak anggota masuk ke Komisi II.
3. Untuk kandidat opsi yang lolos, bangun **satu** susunan lengkap ketujuh anggota dan pastikan seluruh empat aturan serta batas kuota terpenuhi.

#### Kasus B — Matriks Pemasangan Kebutuhan Modul (`ANL-42`, *Batch* 17)

> **Premis**: Lembaga pelatihan menawarkan lima paket kursus—Paket A, Paket B, Paket C, Paket D, dan Paket E—dengan rincian modul persis sebagai berikut:
> * Modul Dasar tersedia pada semua paket.
> * Modul Praktik tidak tersedia pada Paket A dan Paket C (tersedia pada Paket B, Paket D, dan Paket E).
> * Modul Simulasi hanya tersedia pada Paket B dan Paket C.
> * Modul Sertifikasi hanya tersedia pada Paket D dan Paket E.
>
> Seorang peserta membutuhkan tepat Modul Dasar, Modul Praktik, dan Modul Simulasi (tanpa Modul Sertifikasi).
>
> **Pertanyaan**: Paket kursus manakah yang memenuhi kebutuhan peserta tersebut secara persis?
> A. Paket E
> B. Paket B
> C. Paket D
> D. Paket A
> E. Paket C

**Panduan Uji Mandiri (Kasus B)**:

1. Terapkan **Saringan 1 (fitur terlarang)**: coret seluruh paket yang memuat *Modul Sertifikasi*.
2. Terapkan **Saringan 2 (fitur wajib paling membatasi)**: dari paket yang tersisa, coret paket yang tidak memuat *Modul Praktik*.
3. Verifikasi paket terakhir terhadap seluruh daftar kebutuhan (*Dasar, Praktik, Simulasi, tanpa Sertifikasi*).

#### Kasus C — Jaringan Rute Berarah: Menghitung Total Jalur Sah (`ANL-41`, *Batch* 17)

> **Premis**: Seorang petugas lapangan berjalan satu kali dari Pos K menuju Pos P tanpa melewati pos yang sama lebih dari satu kali. Jalur satu arah antarpos adalah sebagai berikut:
> * Dari Pos K terdapat jalur menuju Pos L dan Pos M.
> * Dari Pos L terdapat jalur menuju Pos M dan Pos N.
> * Dari Pos M terdapat jalur menuju Pos N dan Pos P.
> * Dari Pos N terdapat jalur langsung menuju Pos P.
>
> **Pertanyaan**: Berapa banyak pilihan jalur berbeda yang dapat ditempuh petugas lapangan dari Pos K menuju Pos P?
> A. 3 jalur
> B. 6 jalur
> C. 7 jalur
> D. 5 jalur
> E. 4 jalur

**Panduan Uji Mandiri (Kasus C)**:

1. Urutkan simpul mengikuti arah panah (`K, L, M, N, P`) dan tulis $J(K) = 1$.
2. Hitung $J(L), J(M), J(N)$, hingga $J(P)$ dengan menjumlahkan nilai seluruh simpul yang panahnya masuk langsung ke simpul tersebut.

---

#### Kunci Verifikasi Mandiri (Bagian 6.4 — Periksa Hanya Setelah Mencoba Sendiri)

**Verifikasi Kasus A (`ANL-30`)**:

1. Pada total 7 anggota, syarat Komisi I $>$ Komisi II berarti **Komisi I minimal 4 orang** dan **Komisi II maksimal 3 orang**.
2. Uji **Opsi C** ($W \in I$): Aturan 1 ($W \in I \rightarrow (J \in II \land L \in II)$) memaksa `J` dan `L` masuk Komisi II (baru 2 orang di Komisi II). Untuk memenuhi Aturan 4 ($R \in II \lor T \in II$) tanpa memicu Aturan 3 ($M \in II$), tempatkan `T` di Komisi II dan `K, M, R, W` di Komisi I. Periksa susunan `Komisi I = {K, M, R, W}` (4 orang) dan `Komisi II = {J, L, T}` (3 orang): Aturan 1 terpenuhi ($W \in I \rightarrow (J \in II \land L \in II)$), Aturan 2 *vacuously true* ($J \in II$), Aturan 3 *vacuously true* ($M \in I$), dan Aturan 4 terpenuhi ($T \in II$). Susunan ini 100% sah → **Opsi C tepat (*Mungkin Benar*)**.
3. Mengapa empat opsi lain *Pasti Salah*?
   * Jika $J \in I$ (Opsi A): Aturan 2 memaksa $K \in II \land L \in II$; karena $J \in I$, kontraposisi Aturan 1 memaksa $W \in II$ (sudah 3 orang: `K, L, W`); Aturan 4 memaksa minimal 1 dari `{R, T}` masuk Komisi II sehingga Komisi II $\ge 4$ orang (melanggar kuota).
   * Jika $M \in II$ (Opsi B): Aturan 3 memaksa $L \in I \land R \in I$; karena $L \in I$, kontraposisi Aturan 1 & 2 memaksa $W \in II$ dan $J \in II$ (sudah 3 orang: `M, W, J`); karena $R \in I$, Aturan 4 memaksa $T \in II$ sehingga Komisi II $\ge 4$ orang (melanggar kuota).
   * Jika $K \in II$ (Opsi D) atau $R \in II \land T \in II$ (Opsi E): pencacahan utuh menunjukkan tepat 4 susunan sah yang memenuhi seluruh syarat dan kuota Komisi I $>$ Komisi II, yakni `I={K,M,R,W}; II={J,L,T}`, `I={K,M,T,W}; II={J,L,R}`, `I={K,L,M,R}; II={J,T,W}`, dan `I={K,L,M,T}; II={J,R,W}`. Pada **seluruh 4 solusi sah** tersebut, `K` selalu berada di Komisi I dan pasangan `{R, T}` selalu terpisah (satu di Komisi I, satu di Komisi II). Akibatnya, Opsi D dan Opsi E keduanya berstatus *Pasti Salah*.

**Verifikasi Kasus B (`ANL-42`)**:

1. **Saringan 1 (tanpa Modul Sertifikasi)**: Paket D dan Paket E gugur, menyisakan `{A, B, C}`.
2. **Saringan 2 (wajib Modul Praktik)**: Paket A dan Paket C tidak menyediakan Modul Praktik sehingga gugur, menyisakan **Paket B**.
3. **Verifikasi akhir**: Paket B memiliki tepat Modul Dasar, Modul Praktik, dan Modul Simulasi tanpa Modul Sertifikasi → **Opsi B tepat**.

**Verifikasi Kasus C (`ANL-41`)**:

1. Urutan topologis simpul adalah `K, L, M, N, P` dengan nilai awal $J(K) = 1$.
2. Hitungan **Penjumlahan Simpul**:
   * $J(L) = J(K) = 1$
   * $J(M) = J(K) + J(L) = 1 + 1 = 2$
   * $J(N) = J(L) + J(M) = 1 + 2 = 3$
   * $J(P) = J(M) + J(N) = 2 + 3 = \mathbf{5\text{ jalur}}$ → **Opsi D tepat**.
3. Jika didaftar secara eksplisit: (1) `K–L–M–N–P`, (2) `K–L–M–P`, (3) `K–L–N–P`, (4) `K–M–N–P`, dan (5) `K–M–P` (tepat 5 jalur).

---

## 7. Integrasi (*Integration*): Penutup Dunia Tertutup Dukcapil & Jembatan Menuju Modul 3

Dengan selesainya Modul 2B, seluruh spektrum **Penalaran Analitis** pada kasus berjalan **Dinas Kependudukan dan Pencatatan Sipil (Dukcapil)** kini tuntas dari ujung ke ujung. Anda tidak lagi memandang soal Analitis sebagai teka-teki acak yang menuntut keberuntungan, melainkan sebagai keluarga kecil sistem batasan tertutup yang masing-masing memiliki satu alat representasi baku:

* **Modul 2A**: urutan linear (1 & 2 baris) dengan notasi jendela slot dan meja melingkar dengan Teknik Jangkar Jam Dinding serta *Opposite-Pair Lock*.
* **Modul 2B**: pengelompokan kondisional dengan hukum kontraposisi dan De Morgan, matriks multiatribut dan kombinasi anggaran dengan saringan eksklusif serta *pruning*, dan jaringan rute berarah dengan metode penjumlahan simpul serta panjang maksimal bertahap.

Namun, pada ujian CAT BKN yang sesungguhnya, soal **Penalaran Induktif** (Modul 1A–1B) dan **Penalaran Analitis** (Modul 2A–2B) muncul secara bergantian tanpa label bab, di bawah tekanan waktu rata-rata di bawah satu menit per butir. Tantangan terakhir sekaligus paling menentukan adalah **kecepatan diagnosis**: bagaimana mengenali dalam 5 detik apakah sebuah soal berada di *dunia terbuka* atau *dunia tertutup*, menentukan alat bedah yang tepat tanpa ragu, serta menghindari sepuluh jebakan lintas subtes paling mematikan. Seluruh sintesis strategis tersebut akan kita kunci secara terpadu pada **Unit 6 (Modul 3: Sintesis Lintas Subtes, Matriks Diagnostik 5 Detik, & Peta Miskonsepsi Final)**.
