# Modul 2A: Penalaran Analitis Bagian 1 — Sistem Batasan Tertutup, Status Mutlak, Protokol Cepat CAT BKN, serta Pola Linear & Melingkar

Pada **Modul 1A dan 1B**, kita telah menuntaskan seluruh lima rumpun Penalaran Induktif yang beroperasi di bawah **asumsi dunia terbuka**—dunia yang **memperluas isi informasi (*ampliative*)**, **dapat digugurkan bukti baru (*defeasible*)**, dan diukur melalui derajat **kekuatan induktif**. Kini, kita melangkah menyeberang ke kutub epistemologis yang sama sekali berbeda: **subtes Analitis** dalam Tes Intelegensia Umum (TIU) Calon Pegawai Negeri Sipil (CPNS) 2026.

Berdasarkan **Keputusan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (KepmenPANRB) Nomor 674 Tahun 2026**, subtes Analitis bertujuan *"mengukur kemampuan mengurai informasi kompleks, memetakan struktur hubungan antar variabel, serta menyusun atau mengevaluasi kombinasi keputusan yang valid berdasarkan seperangkat syarat dan batasan"*. Di wilayah ini, **Aksioma 1 (Asumsi Dunia Tertutup)** dari Modul 0 berlaku penuh: seluruh entitas dan batasan sudah terkunci di dalam teks, tidak ada informasi liar dari luar soal, dan setiap kesimpulan yang sah dituntut memenuhi standar **validitas deduktif**—bukan sekadar "cukup mungkin" atau "biasanya terjadi".

Modul 2A ini membangun fondasi penguasaan Analitis secara sistematis melalui tiga pilar: memahami arsitektur **sistem batasan tertutup** beserta tiga **status logis mutlak** (*Pasti Benar*, *Pasti Salah*, dan *Mungkin Benar*), menguasai **Protokol Cepat 54 Detik** untuk menekan beban kognitif pada ujian *Computer Assisted Test* Badan Kepegawaian Negara (CAT BKN), serta membedah geometri dua pola paling sering muncul, yakni **pola linear** (satu baris dan dua baris) dan **pola melingkar**.

## 1. Kasus Dunia Nyata: Dua Tantangan Operasional di Meja Pelayanan Dukcapil

Mari kita kembali ke kasus berjalan pertama dari Modul 0 (yang telah kita simpan sejak penutup Modul 1B): **Dinas Kependudukan dan Pencatatan Sipil (Dukcapil)** sebuah kabupaten. Setelah pada Modul 0 kita membedah giliran harian lima petugas loket (Rama, Sinta, Tari, Umar, dan Vina), kini sebagai kepala seksi pelayanan Anda menghadapi dua persoalan tata kelola berskala mingguan yang tidak bisa diselesaikan lewat perkiraan statistik, melainkan harus patuh 100% pada **syarat dan batasan** tertulis.

Tantangan pertama adalah **penjadwalan linear berbatas**. Anda harus mengatur giliran lima petugas loket utama untuk piket harian dari Senin hingga Jumat (satu petugas per hari) dengan tiga batasan operasional: petugas yang mengambil cuti pada hari tertentu dilarang dijadwalkan pada hari itu, dua petugas junior tidak boleh bertugas tepat berurutan tanpa diselingi petugas senior, dan koordinator loket wajib bertugas lebih awal daripada petugas pelaporan mingguan. Ketika staf Anda menyerahkan satu draf jadwal yang memenuhi seluruh aturan, ia langsung menyimpulkan, *"Karena pada jadwal ini Petugas B jatuh pada hari Rabu, berarti Petugas B pasti bertugas pada hari Rabu."* Kesimpulan itu berbahaya secara administratif: bagaimana jika ternyata ada jadwal sah lain yang menempatkan Petugas B pada hari Kamis? Anda perlu membedakan secara tegas mana penugasan yang **pasti berlaku di setiap jadwal sah**, mana yang **mustahil terjadi**, dan mana yang sekadar **mungkin terjadi secara kontingen**.

Tantangan kedua adalah **tata letak posisi duduk terstruktur**. Pada rapat koordinasi mingguan, enam pejabat fungsional—kepala seksi, koordinator loket, operator sistem, verifikator berkas, arsiparis, dan petugas pengaduan—duduk mengelilingi meja bundar dengan enam kursi berjarak sama. Demi kelancaran serah terima berkas, ditetapkan posisi duduk yang saling berhadapan langsung dan urutan searah jarum jam tertentu. Apabila Anda mencoba memutar-mutar keenam posisi itu di dalam kepala tanpa jangkar posisi tetap, memori kerja Anda segera penuh dan rawan keliru membedakan sisi bersebelahan dari sisi berhadapan.

Dua persoalan Dukcapil inilah yang menjadi miniatur presisi dari soal Analitis pola linear dan melingkar pada Seleksi Kompetensi Dasar (SKD) CPNS: inti tugasnya bukan menebak-nebak kemungkinan, melainkan memetakan keseluruhan ruang kombinasi yang diizinkan oleh **syarat dan batasan**.

## 2. Aktivasi & Pembongkaran Empat Miskonsepsi Populer

Sebelum masuk ke teknik formal, kita perlu membersihkan empat kekeliruan intuitif yang paling sering membuat pemelajar dewasa kehilangan waktu atau terjebak opsi pengecoh pada subtes Analitis.

Pertama, **miskonsepsi bahwa menemukan satu susunan cocok berarti opsi tersebut berstatus "Pasti Benar"**. Inilah jebakan paling mematikan di ruang ujian CAT BKN. Seperti yang sudah kita saksikan pada `ANL-45` di Modul 0, satu sistem batasan sering kali menghasilkan dua, tiga, atau lebih susunan sah yang berbeda. Apabila sebuah pernyataan benar pada Susunan 1 tetapi salah pada Susunan 2, status logisnya hanyalah **Mungkin Benar (tidak pasti/kontingen)**, bukan **Pasti Benar**. Memilih opsi hanya karena "cocok dengan sketsa pertama yang saya gambar" adalah sumber kesalahan nomor satu pada soal Analitis.

Kedua, **miskonsepsi bahwa setiap soal Analitis wajib menghasilkan satu urutan tunggal yang lengkap dari awal hingga akhir**. Banyak peserta ujian panik dan membuang dua menit mencoba memaksa seluruh entitas menempati satu slot pasti, padahal pembuat soal memang sengaja menyusun **urutan parsial (*partial order*)**—di mana dua cabang entitas di bagian tengah dibiarkan bebas saling mendahului, sementara hanya posisi ekstrem (urutan pertama dan terakhir) yang terkunci mutlak. Memaksakan urutan tunggal pada soal bercabang hanya menghabiskan waktu dan memicu asumsi liar yang melanggar Aksioma 1.

Ketiga, **miskonsepsi bahwa soal harus dikerjakan urut dari kalimat aturan pertama hingga kalimat terakhir**. Dalam teori beban kognitif John Sweller, memasukkan aturan yang paling longgar terlebih dahulu (misalnya *"B lebih awal daripada E"*) langsung meledakkan jumlah cabang kemungkinan di memori kerja sehingga menciptakan beban kognitif ekstrinsik yang tidak perlu. Prinsip emas penyelesaian **syarat dan batasan** justru kebalikannya: selalu mulai dari **jangkar terketat (*most-constrained anchor*)**—yakni entitas yang ruang geraknya paling sempit atau blok posisi yang paling besar—lalu baru masukkan aturan longgar untuk menyaring sisa ruangnya.

Keempat, **miskonsepsi bahwa meja melingkar memiliki ujung kiri dan ujung kanan seperti garis lurus**. Pada susunan linear enam kursi (1–6), kursi 1 dan kursi 6 berada di dua ujung terjauh yang tidak bersentuhan. Sebaliknya, pada meja melingkar enam kursi, kursi 6 justru **bersebelahan langsung** dengan kursi 1, dan dua kursi dikatakan **berhadapan langsung** hanya apabila jumlah kursi genap dan jaraknya tepat separuh lingkaran ($6 / 2 = 3$ langkah: kursi 1 berhadapan dengan 4, kursi 2 dengan 5, kursi 3 dengan 6). Melupakan sifat topologi siklik ini membuat peserta keliru menempatkan posisi "tepat di antara" atau "berhadapan". Setelah keempat miskonsepsi tersebut dibersihkan, mari kita bangun fondasi formal sistem batasan tertutup dan tiga status logis mutlaknya.

## 3. Pilar Pertama: Sistem Batasan Tertutup (*Constraint Satisfaction*) & Status Logis Mutlak

### 3.1. Anatomi *Constraint Satisfaction Problem* (CSP)

Secara formal dalam logika terapan dan ilmu keputusan, setiap soal Analitis merupakan sebuah **masalah pemenuhan batasan** (*Constraint Satisfaction Problem* atau CSP) di dalam **asumsi dunia tertutup**. Setiap CSP selalu dibangun dari tiga komponen baku:

1. **Himpunan variabel atau entitas (**$V$**)**: objek yang akan ditempatkan atau dijadwalkan (misalnya enam aplikasi $A, B, C, D, E, F$ atau enam peserta rapat $P, Q, R, S, T, U$).

2. **Himpunan domain atau slot (**$D$**)**: wadah yang tersedia untuk diisi (misalnya urutan ke-1 hingga ke-6, dua baris empat kursi, atau enam kursi meja bundar).

3. **Seperangkat syarat dan batasan (**$C$**)**: aturan eksplisit yang melarang kombinasi tertentu dan mewajibkan relasi tertentu antarvariabel.

Setiap solusi $s$ merupakan pemetaan $f: V \to D$. Pada pola linear dan melingkar standar CPNS, berlaku pula batasan implisit **korespondensi satu-satu (*bijeksi / all-different*)**—setiap entitas menempati tepat satu slot dan setiap slot ditempati tepat satu entitas—kecuali teks soal secara eksplisit mengizinkan slot kosong atau pengulangan. Seluruh pemetaan yang mematuhi 100% batasan di dalam $C$ membentuk **ruang solusi sah (**$S$**)**. Di dalam dunia tertutup ini, tidak ada konsep "80% sah": satu susunan entah anggota penuh dari $S$ (sah), entah di luar $S$ (tidak sah). Selain itu, setiap soal CPNS yang terdefinisi baik selalu memenuhi prasyarat **ruang solusi tidak kosong (**$S \neq \emptyset$**, yakni** $|S| \ge 1$**)**.

### 3.2. Tiga Status Logis Mutlak atas Ruang Solusi Sah ($S$)

Setiap pertanyaan Analitis meminta Anda menilai status kebenaran suatu pernyataan $P$ terhadap keseluruhan ruang solusi sah $S$ (dengan $|S| \ge 1$, dan $|S_P|$ menyatakan jumlah solusi sah di dalam $S$ yang membuat $P$ bernilai benar). Ada tiga kategori status yang wajib dipahami beserta satu distingsi penting antara makna *inklusif* dan *kontingen*:

* **Pasti Benar (*Must Be True*,** $|S_P| = |S|$**)**: Pernyataan $P$ bernilai benar pada **100% susunan di dalam** $S$ (berlaku pada *setiap* solusi sah tanpa kecuali). Untuk **menggugurkan** opsi pengecoh pada soal "Pasti Benar", Anda cukup menemukan **satu saja contoh susunan sah** di mana $P$ salah. Sebaliknya, untuk **membuktikan** $P$ pasti benar tanpa mendaftar seluruh solusi, gunakan **uji kontradiksi**: andaikan $P$ salah ($\neg P$), lalu tunjukkan bahwa pengandaian itu memaksa pelanggaran salah satu batasan di $C$.

* **Pasti Salah / Tidak Mungkin Benar (*Must Be False / Cannot Be True*,** $|S_P| = 0$**)**: Pernyataan $P$ bernilai salah pada **100% susunan di dalam** $S$ (0 solusi sah yang memenuhi $P$). Untuk **menggugurkan** opsi pengecoh pada soal "Tidak Mungkin Benar", Anda cukup menyusun **satu contoh susunan sah** di mana $P$ benar. Untuk **membuktikan** $P$ pasti salah, andaikan $P$ benar lalu tunjukkan bahwa hal itu langsung memicu kontradiksi terhadap batasan di $C$.

* **Mungkin Benar — Distingsi Inklusif vs. Kontingen**:

  * **Mungkin Benar secara inklusif (*Could Be True*,** $|S_P| \ge 1$**)**: Pernyataan $P$ bernilai benar pada **minimal satu** solusi sah ($\equiv \neg\text{Pasti Salah}$). Di bawah definisi inklusif ini (dengan $S \neq \emptyset$), setiap pernyataan *Pasti Benar* secara logis juga termasuk himpunan bagian dari *Mungkin Benar* ($\text{Pasti Benar} \subseteq \text{Mungkin Benar}$). Pada soal CAT BKN yang menanyakan *"pernyataan manakah yang mungkin benar?"*, keempat opsi pengecohnya selalu berstatus **Pasti Salah** ($|S_P| = 0$), sehingga satu contoh susunan sah sudah cukup membuktikan jawaban.

  * **Mungkin Benar yang Tidak Pasti / Kontingen (**$1 \le |S_P| < |S|$**)**: Pernyataan $P$ benar pada sebagian solusi sah tetapi salah pada sebagian solusi sah lainnya. Makna kontingen inilah yang membentuk partisi **tiga status saling meniadakan** pada Aksioma 1 Modul 0 (*Pasti Benar*, *Mungkin Benar \[tidak pasti/kontingen\]*, dan *Pasti Salah*). Saat kita mengontraskan opsi pengecoh pada soal "Pasti Benar" dengan menyebutnya *"hanya Mungkin Benar (kontingen)"*, yang dimaksud adalah pernyataan tersebut berlaku pada sebagian solusi tetapi gagal pada solusi sah lainnya.

### 3.3. Matriks Pembuktian dan Pengguguran Tiga Status Mutlak

Untuk mencegah kesalahan fatal mencampuradukkan ketiga status di bawah tekanan waktu ujian, tabel berikut merangkum syarat pembuktian dan cara tercepat menggugurkan masing-masing status pada ruang solusi tak kosong ($|S| \ge 1$):

| Status Logis Pernyataan $P$ | Syarat pada Ruang Solusi Sah ($S$) | Cara Tercepat Membuktikan | Cara Tercepat Menggugurkan (Eliminasi Opsi) | 
| ----- | ----- | ----- | ----- | 
| **Pasti Benar** | Benar pada seluruh solusi sah (\$ | S_P | = | 
| **Pasti Salah / Tidak Mungkin Benar** | Salah pada seluruh solusi sah (\$ | S_P | = 0\$) | 
| **Mungkin Benar (Inklusif / *Could Be True*)** | Benar pada minimal 1 solusi sah (\$ | S_P | \\ge 1\$; memuat *Pasti Benar* & *Kontingen*) | 

Memahami ketiga status logis mutlak saja belum cukup tanpa strategi eksekusi yang hemat memori kerja; untuk itulah kita membutuhkan Protokol Cepat CAT BKN pada pilar kedua berikut ini.

## 4. Pilar Kedua: Protokol Cepat CAT BKN (\~54 Detik) & Manajemen Beban Kognitif

Pada pelaksanaan SKD CPNS melalui CAT BKN, peserta menyelesaikan 110 soal dalam 100 menit—rata-rata **54,5 detik per soal**. Soal Analitis kerap menjadi "lubang hitam waktu" bukan karena tingkat kesulitannya yang mustahil, melainkan karena peserta mencoba menyimpan lima hingga enam batasan verbal sekaligus di dalam memori kerja (*working memory*) sambil membaca ulang paragraf berkali-kali. Menurut Teori Beban Kognitif Sweller, kapasitas memori kerja manusia sangat terbatas; memindahkan relasi verbal ke dalam **notasi visual ringkas di kertas buram** secara seketika membebaskan memori kerja untuk penalaran deduktif.

Terapkan **Protokol Cepat 4 Langkah** berikut secara disiplin setiap kali menghadapi soal Analitis:

1. **Langkah 1 (\~5 detik) — Kunci Struktur & Target Status**: Baca kalimat pertanyaan (*stem*) terlebih dahulu sebelum merinci aturan. Kenali apakah soal menuntut *urutan tunggal*, *daftar urutan lengkap yang sah*, *Pasti Benar*, *Tidak Mungkin Benar*, atau *Mungkin Benar*. Membaca pertanyaan di awal mencegah Anda membuang waktu menyusun semua cabang yang sebenarnya tidak ditanyakan.

2. **Langkah 2 (\~10 detik) — Kompresi ke Notasi Simbol Baku Kertas Buram**: Sebagai perluasan operasional dari Kamus Penanda Logika Bahasa Indonesia pada Modul 0, terjemahkan setiap kalimat aturan ke kertas buram memakai simbol yang tegas dan tidak ambigu agar tidak perlu membaca ulang paragraf soal:

   * Blok berurutan ketat (*tepat sebelum* / berdampingan terurut): `[C D]`

   * Blok bersebelahan tak terurut (*A dan B bersebelahan*): `[A B]` atau `[B A]`

   * Blok berjarak eksak (*tepat dua entitas di antara A dan B*): `[A _ _ B]` atau `[B _ _ A]`

   * Urutan relatif (*lebih awal daripada*, boleh diselingi): `B < E`

   * Larangan bersebelahan (*A tidak boleh bersebelahan dengan B*): `¬[A–B]`

   * Posisi terkunci terbatas (konsisten secara tipe): `pos(F) ∈ {1, 6}` dan `Slot 4 ∈ {A, B}`

   * Posisi berhadapan langsung di meja bundar: `A ⟷ D` *(berhadapan; dibedakan dari biimplikasi logika)*

   * Posisi bersebelahan antarbaris (dua baris): `P || R`

3. **Langkah 3 (\~15 detik) — Mulai dari Jangkar Terketat & Tarik Deduksi Tersembunyi (*Hidden Deductions*)**:

   * **Prioritas 1 (Posisi Mutlak/Terbatas)**: Kunci entitas yang hanya punya 1–2 slot, seperti `pos(F) ∈ {1, 6}` atau `Slot 4 ∈ {A, B}`.

   * **Prioritas 2 (Blok Besar & Blok Berjarak)**: Masukkan blok ketat `[C D]` atau blok berjarak `[A _ _ B]` karena blok multi-slot paling cepat memotong ruang kemungkinan.

   * **Prioritas 3 (Deduksi Tersembunyi)**: Gabungkan dua aturan sederhana untuk menemukan larangan yang tidak tertulis langsung di teks. Contoh klasik: dari `B < E`, langsung tarik deduksi tersembunyi bahwa **`B` tidak mungkin di urutan terakhir (ke-6)** dan **`E` tidak mungkin di urutan pertama (ke-1)**. Contoh kedua: jika `B < E` dan `pos(F) ∈ {1, 6}`, periksa apa yang terjadi bila `B` diletakkan tepat sebelum `F` (pola inilah yang akan langsung memecahkan `ANL-21` dalam 15 detik).

4. **Langkah 4 (\~20 detik) — Pilih Strategi Saringan Sesuai Tipe Pertanyaan**:

   * **Tipe "Daftar Lengkap yang Sah"** (seperti `ANL-33`): **Jangan menyusun urutan dari nol.** Gunakan teknik **Eliminasi Aturan per Aturan (*Rule-by-Rule Elimination*)**. Ambil Aturan 1, sapu opsi A–E, coret yang melanggar; lanjut ke Aturan 2, coret yang melanggar; dalam 3–4 sapuan biasanya hanya tersisa satu jawaban sah dalam waktu kurang dari 25 detik.

   * **Tipe "Tidak Mungkin Benar" / "Pasti Benar"**: Fokus terlebih dahulu pada opsi yang melibatkan **entitas paling terikat** (entitas yang muncul di 2–3 aturan sekaligus), lalu jalankan uji kontradiksi cepat sesuai Tabel 3.3.

Dengan fondasi status mutlak dan protokol kecepatan ini terkunci, mari kita bedah geometri spesifik dari dua keluarga pola utama Modul 2A: pola linear (satu baris dan dua baris) serta pola melingkar.

## 5. Pilar Ketiga: Bedah Geometri Pola Linear (1 Baris & 2 Baris) serta Pola Melingkar

### 5.1. Pola Linear Satu Baris: Urutan Total vs. Urutan Parsial (*Partial Order*)

Pada pola linear satu dimensi, $N$ entitas ditempatkan pada $N$ slot berurutan (1 hingga $N$, tercepat hingga terlambat, atau tertinggi hingga terendah). Kesalahan paling umum terjadi ketika pemelajar menyamakan **kedekatan ketat** (*tepat sebelum*, yakni blok `[M N]` yang tidak boleh diselingi apa pun) dengan **urutan relatif** (*lebih awal daripada*, yakni `L < P` yang boleh tepat sebelumnya ataupun diselingi satu, dua, atau tiga entitas lain).

Secara struktural, soal linear terbagi menjadi dua bentuk:

* **Urutan Total (*Total Order*)**: Seluruh syarat dan batasan cukup rapat sehingga hanya tersisa satu urutan tunggal (atau beberapa cabang kecil yang semua slotnya terisi penuh).

* **Urutan Parsial / Rantai Bercabang (*Partial Order*)**: Batasan membentuk dua atau lebih rantai paralel yang bertemu di ujung, tetapi tidak membandingkan elemen antarcabang di bagian tengah. Bayangkan alur verifikasi enam berkas Dukcapil (`K1` hingga `K6`) dengan dua jalur paralel: `K1 < K2 < K4 < K6` dan `K1 < K3 < K5 < K6`. Ada tiga prinsip umum grafik urutan parsial yang langsung menghemat waktu:

  1. **Simpul sumber tunggal pasti di urutan ke-1**: karena hanya `K1` yang tidak didahului berkas mana pun, `K1` pasti berada di posisi pertama.

  2. **Simpul muara tunggal pasti di urutan ke-**$N$: karena hanya `K6` yang tidak mendahului berkas mana pun, `K6` pasti berada di posisi terakhir (ke-6).

  3. **Teknik jendela slot (*slot window*)**: hitung jumlah pendahulu wajib dan penerus wajib setiap entitas. Karena `K2` didahului minimal 1 berkas (`K1`) dan mendahului minimal 2 berkas (`K4, K6`), jendela posisi `K2` langsung terkunci di `pos(K2) ∈ {2, 3, 4}`—sehingga klaim bahwa `K2` berada di posisi ke-1, ke-5, atau ke-6 otomatis berstatus **Pasti Salah**, sementara klaim perbandingan antarcabang (seperti `K2 < K3`) berstatus **Mungkin Benar (kontingen)** karena cabang tengah bebas bertukar.

### 5.2. Pola Linear Dua Baris (*Two-Row Linear*) & Demonstrasi Grid $2 \times 4$

Pola linear dua baris sebenarnya adalah dua garis linear paralel yang diikat oleh relasi **bersebelahan antarbaris** (nomor kursi sama, baris berbeda). Sebelum menggambar, bedakan terlebih dahulu orientasi ruangnya:

* **Dua baris searah** (seperti kursi bus atau ruang ujian komputer): kedua baris sama-sama menghadap ke depan sehingga arah depan-belakang dan kiri-kanan seragam.

* **Dua baris saling berhadapan** (seperti dua sisi meja rapat memanjang): posisi duduk baris utara dan baris selatan saling berhadapan sehingga arah kiri dan kanan kedua baris saling berkebalikan.

Sebagai demonstrasi visual singkat, perhatikan delapan petugas loket Dukcapil (`L1` hingga `L8`) yang duduk dalam **dua baris searah** (Baris Kiri dan Baris Kanan, Kursi 1–4 dari depan ke belakang): `L8` duduk di Baris Kanan tepat di belakang `L7` dan bersebelahan antarbaris dengan `L4`; `L3` tepat di depan `L4`; blok `[L1 L2]` duduk di depan `L3`; sedangkan blok `[L5 L6]` duduk di depan `L7`. Begitu jangkar baris `L8` (Kanan) dan pasangannya `L4` (Kiri) diletakkan di grid $2 \times 4$, kedua rantai langsung terkunci utuh tanpa percabangan:

| Nomor Kursi (Depan → Belakang) | Baris Kiri | Baris Kanan | 
| ----- | ----- | ----- | 
| Kursi 1 (Paling Depan) | `L1` | `L5` | 
| Kursi 2 | `L2` | `L6` | 
| Kursi 3 | `L3` | `L7` | 
| Kursi 4 (Paling Belakang) | `L4` | `L8` | 

### 5.3. Pola Melingkar (*Circular Seating*) & Teknik Jangkar Jam Dinding

Pada meja bundar berkapasitas $N$ kursi yang berjarak sama, tidak ada posisi "ujung kiri" atau "ujung kanan" yang mutlak karena memutar seluruh peserta satu kursi searah jarum jam menghasilkan susunan relatif yang identik. Untuk memutus kebingungan rotasi tersebut, gunakan **Teknik Jangkar Jam Dinding (*Clock-Face Anchor*)**:

1. **Kunci satu jangkar di pukul 12 (Kursi 1)**: Pilih entitas yang paling terikat—terutama entitas yang memiliki aturan **berhadapan langsung** sekaligus aturan **arah jarum jam**—lalu tempatkan secara tetap di Kursi 1 (atas/pukul 12).

2. **Terapkan rumus jarak berhadapan untuk** $N$ **genap vs.** $N$ **ganjil**: Pada meja berkapasitas $N$ genap, pasangan yang **berhadapan langsung** selalu terpisah tepat $N / 2$ langkah. Untuk 6 kursi (pola paling sering muncul di CPNS), pasangan berhadapannya hanya tiga: **Kursi 1 ⟷ Kursi 4**, **Kursi 2 ⟷ Kursi 5**, dan **Kursi 3 ⟷ Kursi 6**. Sebaliknya, pada meja berkapasitas $N$ **ganjil** (misalnya 5 atau 7 kursi), tidak ada posisi berhadapan langsung sehingga jangkar harus dimulai dari blok bersebelahan terketat.

3. **Kunci arah putaran dan uji perspektif kiri/kanan**: Beri nomor Kursi `1 → 2 → 3 → 4 → 5 → 6` bergerak **searah jarum jam** (*clockwise*). Apabila soal memakai petunjuk *"di sebelah kanan/kiri"* saat seluruh peserta menghadap ke tengah meja, bayangkan Anda duduk di **Kursi 1 (pukul 12) menghadap pusat meja (pukul 6)**: tangan kanan Anda menunjuk ke pukul 10 (**Kursi 6, berlawanan jarum jam**), sedangkan tangan kiri Anda menunjuk ke pukul 2 (**Kursi 2, searah jarum jam**). Perhatikan pula **simetri pencerminan (refleksi)**: jika teks soal tidak menyebut arah jarum jam maupun kiri/kanan sama sekali, setiap susunan melingkar memiliki kembaran cermin yang sama-sama sah.

4. **Manfaatkan penguncian pasangan berhadapan (*Opposite-Pair Lock*)**: Begitu pasangan berhadapan pertama menempati `1 ⟷ 4` dan satu entitas lain mengisi `2`, sisa kursi yang kosong tinggal `3, 5, 6`. Jika aturan menyebut ada pasangan berhadapan kedua (`C ⟷ E`), pasangan itu **wajib** menempati satu-satunya pasangan berhadapan yang tersisa (`3 ⟷ 6`), yang secara otomatis mengunci kursi `5` untuk entitas tunggal terakhir.

### 5.4. Tabel Ringkas Pemetaan Strategi Pola Linear, Dua Baris, & Melingkar

Tabel berikut merangkum pola visual kertas buram, jangkar prioritas, dan jebakan khas untuk ketiga geometri Modul 2A:

| Geometri Pola | Sketsa Kertas Buram | Jangkar Prioritas Pertama | Jebakan Khas yang Wajib Dihindari | 
| ----- | ----- | ----- | ----- | 
| **Linear 1 Baris** | `1  2  3  4  5  6` (atau diagram cabang untuk *partial order*) | Slot terkunci (`pos(F) ∈ {1, 6}`), blok ketat/berjarak, dan deduksi ujung (`B < E`). | Menyamakan *lebih awal* dengan *tepat sebelum*; memaksa urutan tunggal pada rantai bercabang. | 
| **Linear 2 Baris** | Tabel $2 \times 4$ (Kiri vs. Kanan; Depan ke Belakang) | Entitas yang barisnya eksplisit + pasangan bersebelahan antarbaris (\`L4 |  | 
| **Melingkar (**$N = 6$**)** | Lingkaran jam dinding `1–2–3–4–5–6` searah jarum jam | Kunci 1 pasangan berhadapan di `1 ⟷ 4`, lalu arah jarum jam, lalu *Opposite-Pair Lock*. | Mengira Kursi 6 tidak bersebelahan dengan Kursi 1; tertukar kiri/kanan saat menghadap meja. | 

Setelah memahami peta strategi ketiga geometri di atas, mari kita uji penerapannya secara bertahap pada soal-soal terverifikasi.

## 6. Aplikasi Terbimbing (*Worked Examples* menuju *Faded Worked Examples*)

Sesuai pendekatan Teori Beban Kognitif Sweller, pada bagian ini kita mempraktikkan seluruh perangkat Modul 2A secara bertahap: tiga **contoh terpandu penuh** (*worked examples*) yang mendemonstrasikan teknik *Rule-by-Rule Elimination* (`ANL-33`), uji kontradiksi status *Tidak Mungkin Benar* (`ANL-21`), dan Teknik Jangkar Jam Dinding pada meja melingkar (`ANL-17`); diikuti tiga **latihan terpandu memudar** (*faded worked examples*) yang menguji kemandirian Anda secara progresif pada urutan parsial bercabang (`ANL-46`), linear dua baris (`ANL-15`), dan meja melingkar (`ANL-40`).

### 6.1. Contoh Terpandu Penuh 1 (*Worked Example*) — Eliminasi Aturan per Aturan pada Daftar Urutan Linear (`ANL-33`)

Mari kita bedah soal terverifikasi **`ANL-33`** (Bank Soal *Batch* 16) dengan **Protokol Cepat Langkah 4 (*Rule-by-Rule Elimination*)**:

> **Premis**: Panitia seminar menjadwalkan enam materi—K, L, M, N, P, dan R—untuk disajikan satu per satu dari urutan ke-1 hingga ke-6:
>
> * Materi L harus disajikan lebih awal daripada materi P.
>
> * Materi M harus disajikan tepat sebelum materi N tanpa diselingi materi lain.
>
> * Urutan ke-4 harus diisi oleh materi K atau materi L.
>
> * Materi R harus disajikan pada urutan ke-1 atau urutan ke-6.
>
> **Pertanyaan**: Manakah di antara daftar berikut yang mungkin menjadi urutan penyajian materi dari ke-1 hingga ke-6?
> A. L, P, M, K, N, R
> B. R, M, N, K, P, L
> C. L, M, N, K, R, P
> D. K, M, N, L, P, R
> E. L, P, M, N, K, R

**Langkah Bedah Sistematis (Target < 25 Detik)**:

1. **Identifikasi Tipe**: Soal meminta **daftar urutan lengkap yang sah**. Jangan menyusun urutan dari nol—langsung sapu opsi A–E dengan aturan satu per satu dimulai dari aturan paling cepat dipindai secara visual.

2. **Sapuan Aturan 4 (`pos(R) ∈ {1, 6}`)**: Periksa posisi R pada setiap opsi. Pada **Opsi C** (`L, M, N, K, R, P`), R berada di urutan ke-5 → **Opsi C gugur**.

3. **Sapuan Aturan 3 (`Slot 4 ∈ {K, L}`)**: Periksa huruf keempat pada sisa opsi (A, B, D, E). Pada **Opsi E** (`L, P, M, N, K, R`), urutan ke-4 diisi oleh N → **Opsi E gugur**.

4. **Sapuan Aturan 2 (Blok ketat `[M N]`)**: Periksa apakah M dan N menempel terurut pada sisa opsi (A, B, D). Pada **Opsi A** (`L, P, M, K, N, R`), M dan N diselingi oleh K → **Opsi A gugur**.

5. **Sapuan Aturan 1 (`L < P`)**: Periksa sisa opsi (B dan D). Pada **Opsi B** (`R, M, N, K, P, L`), P berada sebelum L → **Opsi B gugur**.

6. **Verifikasi Akhir Opsi D (`K, M, N, L, P, R`)**: `L` (ke-4) lebih awal daripada `P` (ke-5), `[M N]` menempel di ke-2 dan ke-3, urutan ke-4 diisi `L`, dan `R` di ke-6. Keempat batasan terpenuhi 100% → **Opsi D tepat**.

### 6.2. Contoh Terpandu Penuh 2 (*Worked Example*) — Uji Kontradiksi Status *Tidak Mungkin Benar* (`ANL-21`)

Sekarang kita terapkan **Deduksi Tersembunyi** dan **Uji Kontradiksi** pada soal terverifikasi **`ANL-21`** (Bank Soal *Batch* 11):

> **Premis**: Sebuah dinas menjadwalkan peluncuran enam aplikasi layanan—A, B, C, D, E, dan F—satu per satu dari urutan ke-1 hingga ke-6:
>
> * Aplikasi B diluncurkan lebih awal daripada aplikasi E.
>
> * Aplikasi C diluncurkan tepat sebelum aplikasi D.
>
> * Urutan ke-4 harus diisi oleh aplikasi A atau aplikasi B.
>
> * Aplikasi F harus diluncurkan pada urutan ke-1 atau urutan ke-6.
>
> **Pertanyaan**: Manakah di antara pernyataan berikut yang tidak mungkin benar?
> A. Aplikasi B diluncurkan tepat sebelum aplikasi F.
> B. Aplikasi D diluncurkan tepat sebelum aplikasi A.
> C. Aplikasi F diluncurkan tepat sebelum aplikasi B.
> D. Aplikasi E diluncurkan tepat sebelum aplikasi F.
> E. Aplikasi A diluncurkan tepat sebelum aplikasi E.

**Langkah Bedah Sistematis**:

1. **Kompresi Notasi & Deduksi Tersembunyi**:

   * Batasan: `B < E`; blok `[C D]`; `Slot 4 ∈ {A, B}`; `pos(F) ∈ {1, 6}`.

   * *Deduksi tersembunyi dari `pos(F) ∈ {1, 6}`*: Karena F hanya bisa di urutan ke-1 atau ke-6, setiap pernyataan berbunyi *"X tepat sebelum F"* otomatis memaksa **F berada di urutan ke-6** dan **X berada di urutan ke-5** (mustahil ada aplikasi sebelum urutan ke-1).

2. **Uji Kontradiksi pada Entitas Terketat (Opsi A — `[B F]`)**:

   * Andaikan Opsi A benar (`B` tepat sebelum `F`). Berdasarkan deduksi di atas, hal ini memaksa **`B` di urutan ke-5** dan **`F` di urutan ke-6**.

   * Namun, Aturan 1 mewajibkan `B < E` (harus ada minimal satu slot setelah `B` untuk menampung `E`). Jika `B` sudah di ke-5 dan `F` mengunci ke-6, **tidak tersisa satu pun slot setelah `B` bagi `E`**. Kontradiksi langsung terjadi.

   * Oleh karena itu, **Opsi A berstatus Pasti Salah / Tidak Mungkin Benar**.

3. **Verifikasi Mengapa Opsi B–E Gugur (Masing-Masing Punya Minimal 1 Susunan Sah)**:

   * Opsi B (`[D A]`): sah pada `(F, C, D, A, B, E)`.

   * Opsi C (`[F B]`): sah pada `(F, B, E, A, C, D)`.

   * Opsi D (`[E F]`): sah pada `(A, C, D, B, E, F)`.

   * Opsi E (`[A E]`): sah pada `(F, C, D, B, A, E)`.

   * Seluruhnya memenuhi keempat batasan sehingga berstatus *Mungkin Benar*, mengonfirmasi **Opsi A** sebagai satu-satunya jawaban tepat.

### 6.3. Contoh Terpandu Penuh 3 (*Worked Example*) — Teknik Jangkar Jam Dinding pada Meja Melingkar (`ANL-17`)

Mari kita praktikkan **Teknik Jangkar Jam Dinding** dan *Opposite-Pair Lock* pada soal terverifikasi **`ANL-17`** (Bank Soal *Batch* 11):

> **Premis**: Enam pegawai—A, B, C, D, E, dan F—duduk mengelilingi meja bundar dengan enam kursi berjarak sama:
>
> * A duduk berhadapan langsung dengan D.
>
> * Jika dilihat searah jarum jam, B duduk tepat setelah A.
>
> * C duduk berhadapan langsung dengan E.
>
> * F duduk tepat di antara D dan E.
>
> **Pertanyaan**: Pegawai yang duduk berhadapan langsung dengan B adalah ....
> A. E
> B. F
> C. D
> D. C
> E. A

**Langkah Bedah Sistematis**:

1. **Kunci Jangkar di Pukul 12 (Kursi 1)**:

   * Pilih `A` sebagai jangkar di **Kursi 1**. Karena `A ⟷ D` dan pasangan berhadapan pada 6 kursi berjarak 3 langkah, **`D` langsung terkunci di Kursi 4**.

2. **Terapkan Arah Jarum Jam**:

   * Searah jarum jam (`1 → 2 → 3 → 4 → 5 → 6`), `B` tepat setelah `A` sehingga **`B` terkunci di Kursi 2**.

3. **Terapkan *Opposite-Pair Lock* pada Sisa Kursi (`3, 5, 6`)**:

   * Aturan 3 mewajibkan `C ⟷ E`. Dari tiga kursi kosong (`3, 5, 6`), satu-satunya pasangan yang saling berhadapan adalah **Kursi 3 ⟷ Kursi 6**.

   * Konsekuensi langsungnya: pasangan `{C, E}` wajib mengisi `{3, 6}`, sehingga **Kursi 5 pasti ditempati oleh `F`**.

4. **Kunci Penempatan Akhir & Baca Jawaban**:

   * Aturan 4 menyebut `F` (Kursi 5) berada tepat di antara `D` (Kursi 4) dan `E`, sehingga **`E` wajib di Kursi 6** dan **`C` wajib di Kursi 3**.

   * Satu-satunya susunan searah jarum jam adalah `A(1) – B(2) – C(3) – D(4) – F(5) – E(6)`.

   * Yang berhadapan langsung dengan `B` (Kursi 2) adalah Kursi 5, yakni **`F`** (**Opsi B tepat**). E (Opsi A) dan C (Opsi D) saling berhadapan, D (Opsi C) berhadapan dengan A, sedangkan A (Opsi E) duduk bersebelahan dengan B.

### 6.4. Latihan Terpandu Memudar (*Faded Worked Examples*) — Uji Mandiri Tiga Pola (`ANL-46`, `ANL-15`, & `ANL-40`)

Uji ketajaman Anda pada tiga geometri Modul 2A dengan panduan yang semakin memudar dari Kasus A dan B (3 langkah) hingga Kasus C (2 langkah). Tahan diri untuk tidak membaca kunci di bawah garis pemisah sebelum Anda menyelesaikan sketsa kertas buram sendiri.

#### Kasus A — Urutan Parsial Bercabang 6 Pelari (`ANL-46`, *Batch* 17)

> **Premis**: Enam pelari—A, B, C, D, E, dan F—mencapai garis finis pada waktu yang berbeda-beda:
>
> * A finis lebih cepat daripada B dan C.
>
> * B finis lebih cepat daripada D.
>
> * C finis lebih cepat daripada E.
>
> * D dan E keduanya finis lebih cepat daripada F.
>
> **Pertanyaan**: Pernyataan yang pasti benar mengenai urutan finis keenam pelari tersebut adalah ....
> A. A finis pertama dan F finis paling akhir.
> B. D finis lebih cepat daripada E.
> C. B finis lebih cepat daripada C.
> D. E finis pada urutan kelima.
> E. B finis pada urutan kedua.

**Panduan Uji Mandiri (Kasus A)**:

1. Gambarkan dua rantai urutan terpisah dari tercepat ke terlambat yang keduanya berawal dari `A` dan berakhir di `F`.

2. Periksa apakah ada satu pun aturan yang membandingkan posisi relatif antara cabang `(B, D)` dan cabang `(C, E)`.

3. Berdasarkan prinsip simpul sumber/muara tunggal dan jendela slot (Bagian 5.1), entitas mana saja yang posisinya terkunci 100% (*Pasti Benar*), dan mengapa empat opsi lainnya hanya berstatus *Mungkin Benar (kontingen)*?

#### Kasus B — Posisi Duduk Dua Baris Ruang Ujian CAT (`ANL-15`, *Batch* 11)

> **Premis**: Di ruang ujian CAT terdapat dua baris komputer, yaitu baris kiri dan baris kanan. Masing-masing baris terdiri atas 4 kursi berurutan dari depan ke belakang. Delapan peserta—P, Q, R, S, T, U, V, dan W—duduk dengan aturan:
>
> * P duduk bersebelahan (nomor kursi sama, beda baris) dengan R.
>
> * S duduk tepat di belakang P pada baris yang sama.
>
> * T duduk di depan P pada baris yang sama, dan tepat di belakang Q.
>
> * V duduk di depan R pada baris yang sama, dan tepat di belakang W.
>
> * U duduk di baris kanan, tepat di belakang R, serta bersebelahan dengan S.
>
> **Pertanyaan**: Urutan tempat duduk pada baris kiri dari depan ke belakang adalah ....
> A. T – Q – P – S
> B. Q – T – P – S
> C. Q – T – S – P
> D. W – V – R – U
> E. Q – P – T – S

**Panduan Uji Mandiri (Kasus B)**:

1. Gambar grid $2 \times 4$ (Baris Kiri dan Baris Kanan, Kursi 1–4 dari depan ke belakang), lalu gunakan aturan kelima (*U duduk di baris kanan, tepat di belakang R, serta bersebelahan dengan S*) sebagai jangkar pemisah anggota **baris kiri** dan **baris kanan**.

2. Susun keempat peserta baris kiri dari depan ke belakang memakai dua aturan kedekatan ketat (*T tepat di belakang Q* dan *S tepat di belakang P*).

3. Cocokkan hasil grid Anda dengan lima opsi, dan pastikan Anda memilih urutan **baris kiri** (jangan tertukar dengan pengecoh baris kanan).

#### Kasus C — Meja Melingkar 6 Peserta Rapat (`ANL-40`, *Batch* 17)

> **Premis**: Enam peserta rapat—P, Q, R, S, T, dan U—duduk mengelilingi meja bundar dengan enam kursi berjarak sama:
>
> * P duduk berhadapan langsung dengan S.
>
> * Jika dilihat searah jarum jam, T duduk tepat setelah P.
>
> * Q duduk berhadapan langsung dengan U.
>
> * R duduk tepat di antara S dan Q.
>
> **Pertanyaan**: Peserta rapat yang duduk berhadapan langsung dengan T adalah ....
> A. S
> B. P
> C. Q
> D. U
> E. R

**Panduan Uji Mandiri (Kasus C)**:

1. Kunci `P` di Kursi 1 (pukul 12), lalu tempatkan `S` dan `T` sesuai jarak berhadapan dan arah jarum jam.

2. Terapkan *Opposite-Pair Lock* untuk pasangan `Q ⟷ U` pada tiga kursi kosong yang tersisa, kunci posisi `R`, lalu baca peserta yang berhadapan langsung dengan `T`.

#### Kunci Verifikasi Mandiri (Bagian 6.4 — Periksa Hanya Setelah Mencoba Sendiri)

**Verifikasi Kasus A (`ANL-46`)**:

1. Dua rantai urutan dari tercepat ke terlambat adalah `A < B < D < F` dan `A < C < E < F`.

2. Tidak ada satu pun aturan yang membandingkan cabang `(B, D)` dengan cabang `(C, E)`. Akibatnya, urutan sah seperti `(A, B, D, C, E, F)` maupun `(A, C, E, B, D, F)` sama-sama valid.

3. Pada **seluruh** enam susunan sah, `A` selalu finis pertama dan `F` selalu finis paling akhir → **Opsi A pasti benar**. Opsi B (`D < E`), Opsi C (`B < C`), Opsi D (`E` urutan ke-5), dan Opsi E (`B` urutan ke-2) seluruhnya hanya berstatus *Mungkin Benar (kontingen)* karena masing-masing berlaku pada sebagian susunan sah dan gagal pada susunan sah lainnya.

**Verifikasi Kasus B (`ANL-15`)**:

1. Dari aturan kelima, `U` dan `R` berada di **baris kanan** (`R` tepat di depan `U`), sedangkan `S` (bersebelahan dengan `U`) dan `P` (tepat di depan `S`) berada di **baris kiri**. Karena `T` dan `Q` berada pada baris yang sama dengan `P`, keempat peserta baris kiri adalah `{Q, T, P, S}` (sementara baris kanan diisi `{W, V, R, U}`).

2. Di baris kiri, blok `[Q T]` berada di depan `P`, dan `S` tepat di belakang `P`. Untuk 4 kursi dari depan ke belakang, satu-satunya urutan baris kiri yang sah adalah **`Q – T – P – S`** → **Opsi B tepat**.

3. Opsi A melanggar `T` tepat di belakang `Q`; Opsi C melanggar `S` tepat di belakang `P`; Opsi E melanggar `T` di depan `P`; dan Opsi D adalah pengecoh klasik yang menyajikan urutan **baris kanan** (`W – V – R – U`).

**Verifikasi Kasus C (`ANL-40`)**:

1. Kunci `P` di Kursi 1 sehingga `S` berada di Kursi 4 (`P ⟷ S`), dan searah jarum jam `T` menempati Kursi 2.

2. Dari sisa kursi `3, 5, 6`, satu-satunya pasangan berhadapan bagi `Q ⟷ U` adalah Kursi `3 ⟷ 6`, sehingga **`R` terkunci di Kursi 5**. Karena `R` (Kursi 5) tepat di antara `S` (Kursi 4) dan `Q`, `Q` wajib di Kursi 6 dan `U` di Kursi 3. Susunan tunggal searah jarum jam: `P(1) – T(2) – U(3) – S(4) – R(5) – Q(6)`.

3. Yang berhadapan langsung dengan `T` (Kursi 2) adalah Kursi 5, yakni **`R`** → **Opsi E tepat**. Opsi A (S) berhadapan dengan P, Opsi C (Q) berhadapan dengan U, sedangkan Opsi B (P) dan Opsi D (U) duduk bersebelahan dengan T.

## 7. Integrasi: Batas Berlaku Modul 2A & Jembatan Menuju Modul 2B

Dengan menguasai Modul 2A, kedua tantangan operasional di meja **Dinas Kependudukan dan Pencatatan Sipil (Dukcapil)** kini dapat diselesaikan secara ketat dan cepat: jadwal piket harian tidak lagi dinilai dari satu sketsa tunggal melainkan dari status mutlak atas seluruh ruang solusi sah, sementara tata letak rapat meja bundar enam orang terkunci seketika lewat Teknik Jangkar Jam Dinding dan *Opposite-Pair Lock*.

Namun, perhatikan bahwa tidak semua persoalan **syarat dan batasan** tertutup berbentuk urutan posisi atau lingkaran kursi. Di dunia kerja maupun di layar CAT BKN, Anda akan sering menjumpai tiga pola Analitis lanjutan yang menuntut alat representasi berbeda:

1. **Pengelompokan dan pembagian tim bersyarat kondisional** (*"Jika analis A masuk Tim I, analis B tidak boleh di Tim I"*—yang menuntut penguasaan **kontraposisi** dan implikasi berantai);

2. **Matriks multiatribut dan evaluasi kombinasi anggaran** (memilih paket fitur atau 3 dari 5 usulan kegiatan di bawah batas pagu anggaran); serta

3. **Jaringan rute berarah (*directed network*)** (menghitung panjang jalur maksimal dan total pilihan rute sah antarpos tanpa pengulangan).

Ketiga pola lanjutan tersebut akan kita bedah habis beserta contoh terpandu dan latihan memudar terverifikasi pada **Modul 2B (Penalaran Analitis Bagian 2)**.