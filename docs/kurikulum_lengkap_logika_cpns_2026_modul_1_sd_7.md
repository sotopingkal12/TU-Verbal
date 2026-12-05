# Kurikulum Lengkap Logika Formal, Silogisme, Penalaran Induktif, & Probabilitas Bayes — Persiapan TIU CPNS 2026 (Edisi Ramah Pemula, ASD, ADHD, & Disleksia)

> **Panduan Membaca Edisi Ini:** Seluruh teks disusun dengan bahasa Indonesia baku, literal, runut langkah demi langkah, dan paragraf pendek. Bagian sejarah atau teori lanjutan dibungkus dalam kotak lipat **Pendalaman (Opsional — Boleh Dilewati)** agar alur belajar utama tetap jernih dan fokus. Di bagian akhir tersedia **Glosarium Istilah** dalam bahasa sehari-hari.

## Daftar Isi

1. **Modul 1:** Fondasi Argumen, Validitas, dan Batas Deduksi–Induksi (Dimulai dari 3 Contoh Soal CPNS)
2. **Modul 2:** Logika Proposisional, Konektif, dan Tabel Kebenaran
3. **Modul 3:** Proposisi Kategorikal, Distribusi Term, dan Strategi Kunci Jawaban
4. **Modul 4:** Silogisme Kategorikal, Diagram Venn 3 Lingkaran, dan 6 Aturan Formal
5. **Modul 5:** Translasi Bahasa Indonesia, Entimem, Sorites, dan Silogisme Campuran TIU
6. **Modul 6:** Penalaran Induktif TIU CPNS 2026 (Disertai Contoh Soal Bergaya CPNS)
7. **Modul 7:** Kalibrasi Kognitif, Strategi 110 Soal/100 Menit, Probabilitas, Teorema Bayes, dan *Expected Value*
8. **Glosarium Istilah Ramah Pemula**

---

# Modul 1: Fondasi Argumen, Validitas, dan Batas Deduksi–Induksi

Modul ini membahas dasar logika deduktif untuk menjawab soal silogisme TIU CPNS. Materi disusun langkah demi langkah dari contoh soal menuju aturan inti.

## 1. Mulai dari 3 Contoh Soal Bergaya CPNS

Sebelum masuk ke istilah logika, perhatikan tiga contoh mini berikut. Tiga contoh ini menunjukkan pola dasar yang paling sering muncul di ujian.

**Contoh 1: Silogisme Valid Sederhana**

- Premis 1: Semua peserta yang lulus seleksi administrasi berhak mengikuti ujian CAT.
- Premis 2: Rina lulus seleksi administrasi.
- Kesimpulan: Rina berhak mengikuti ujian CAT.

Status: **Valid.** Jika Premis 1 dan Premis 2 benar, maka kesimpulan pasti benar. Tidak ada kemungkinan lain yang membuat kesimpulan itu salah.

**Contoh 2: Jebakan Kesimpulan Terdengar Benar, Padahal Tidak Valid**

- Premis 1: Semua pegawai negeri adalah warga negara Indonesia.
- Premis 2: Budi adalah warga negara Indonesia.
- Kesimpulan: Budi adalah pegawai negeri.

Status: **Tidak valid.** Kesimpulan ini mungkin terdengar wajar di dunia nyata, tetapi tidak didukung oleh premis. Budi bisa saja warga negara Indonesia yang bekerja di sektor swasta.

**Contoh 3: Jebakan Kata "Sebagian"**

- Premis: Sebagian peserta ujian tidak membawa pensil.
- Kesimpulan: Sebagian peserta ujian membawa pensil.

Status: **Tidak valid.** Dalam logika, kata **sebagian** berarti **minimal satu, dan bisa saja semua**. Jika seluruh peserta di ruangan tidak membawa pensil, premis tetap benar, tetapi kesimpulan menjadi salah.

## 2. Apa Itu Argumen (dan Apa yang Bukan Argumen)?

Dalam logika, **argumen** bukan pertengkaran atau debat emosional. Argumen adalah rangkaian pernyataan yang saling terhubung.

Di dalam argumen, satu atau lebih pernyataan (**premis**) digunakan sebagai alasan untuk menopang satu pernyataan lain (**kesimpulan**).

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Soal cerita dan bacaan sehari-hari sering mencampur inti logika dengan kalimat pengantar, urutan yang dibolak-balik, atau informasi pengalih. Memisahkan premis dan kesimpulan lalu menyusunnya ke Bentuk Standar membantu kamu melihat struktur alasan secara langsung tanpa terpengaruh gaya bahasa.

### Tiga Fungsi Pernyataan yang Sering Tercampur

Dalam bacaan sehari-hari, ada tiga tujuan penyampaian yang perlu dibedakan:

1. **Persuasi (Persuasion):** Bertujuan membuat pembaca percaya atau bertindak. Persuasi bisa memakai bahasa yang meyakinkan meskipun alasannya lemah.
2. **Justifikasi (Justification):** Memberikan alasan logis untuk membuktikan kesimpulan yang belum tentu diterima pembaca.
3. **Penjelasan (Explanation):** Menggunakan aturan umum dan fakta untuk menjelaskan mengapa suatu peristiwa terjadi. Pada penjelasan, kejadian utamanya sudah dianggap sebagai fakta, bukan hal yang sedang dibuktikan.

### Jebakan Penanda Argumen

Untuk membedah soal cerita, cari kata penanda premis (seperti **karena**, **sebab**, **mengingat**) dan penanda kesimpulan (seperti **jadi**, **maka**, **oleh karena itu**).

Perhatikan dua jebakan berikut agar tidak salah menandai premis dan kesimpulan:

- **Penanda ganda ("karena", "sebab", dan "since"):** Dalam bahasa Indonesia, kata "karena" atau "sebab" bisa menandai penjelasan sebab-akibat, bukan pembuktian argumen. Dalam bahasa Inggris, kata "since" juga bisa berarti urutan waktu (misalnya "It's been raining since my vacation began"), yang bukan merupakan argumen.
- **Kalimat "Jika P, maka Q" sendirian BUKAN argumen:** Kata "maka" di dalam satu kalimat syarat tidak menyatakan bahwa P benar dan tidak menarik Q sebagai kesimpulan. Kalimat tersebut baru merupakan satu pernyataan majemuk yang siap dipakai sebagai premis.

### Menyusun Argumen ke Bentuk Standar

Agar tidak bingung dengan urutan kalimat yang dibolak-balik, tulis argumen dalam **Bentuk Standar (Standard Form)**. Premis diberi nomor di atas garis, lalu kesimpulan ditulis di bawah garis setelah simbol `∴` (dibaca: jadi).

```text
(1) Premis 1 (fakta atau aturan yang diberikan)
(2) Premis 2 (fakta atau aturan yang diberikan)
──────────────────────────────────────────
∴   Kesimpulan (pernyataan yang diuji validitasnya)
```

### Empat Langkah Membersihkan Argumen Panjang

Jika menghadapi teks soal yang panjang, lakukan empat langkah ini secara berurutan:

1. **Buang kalimat berlebih dan pengalih isu:** Singkirkan pengulangan kata yang tidak menambah makna (excess verbiage) serta kalimat pengalih perhatian yang tidak menopang kesimpulan (red herring).
2. **Perjelas batas pernyataan:** Perhatikan anak kalimat (seperti kata "yang...") dengan teliti. Jangan memotong syarat tambahan yang menentukan cakupan premis.
3. **Kenali pola dukungan antar-premis:** Bedakan tiga struktur hubungan premis berikut:
   - **Linear (Berantai):** Premis 1 menopang Premis 2, lalu Premis 2 menopang Kesimpulan (`1 → 2 → 3`).
   - **Branching (Bercabang):** Dua atau lebih premis independen yang masing-masing secara terpisah menopang **satu kesimpulan yang sama**. Contoh: "Saya tidak ikut menonton bioskop karena saya tidak suka film horor, dan selain itu saya sedang sibuk mengerjakan tugas." Kedua alasan tersebut berdiri sendiri, tetapi sama-sama menopang satu kesimpulan ("saya tidak ikut menonton bioskop").
   - **Joint (Gabungan):** Dua atau lebih premis harus bekerja bersama untuk menurunkan kesimpulan. Jika salah satu premis dihapus, kesimpulan tidak bisa ditarik. Pola silogisme TIU CPNS umumnya berbentuk gabungan.
4. **Cek premis tersirat:** Dalam analisis bacaan sehari-hari, kita kadang perlu mencari premis yang tidak ditulis. **Namun, di soal Silogisme TIU CPNS, kamu dilarang menambahkan premis dari luar.** Jika premis yang tertulis tidak cukup untuk menurunkan kesimpulan, kesimpulan tersebut tidak valid.

## 3. Validitas, Kebenaran Faktual, dan Soundness

Kesalahan paling umum bagi pemula adalah menyamakan kata **valid** dengan **benar menurut kenyataan**. Dalam logika deduktif, **validitas hanya menilai struktur hubungan antara premis dan kesimpulan**, bukan fakta di dunia nyata.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Logika deduktif memastikan kesimpulan benar-benar lahir dari premis tanpa celah kebocoran. Di ujian TIU CPNS, pembuat soal sering memakai premis fiktif atau tidak biasa agar yang diuji adalah kemampuan menalar murni, bukan hafalan pengetahuan umum. Jika kamu memilih jawaban hanya karena terdengar benar menurut pengalaman, kamu mudah tertipu oleh argumen yang cacat secara struktur.

**Definisi Validitas Deduktif:** Sebuah argumen disebut **valid** jika dan hanya jika **mustahil** semua premisnya bernilai Benar sementara kesimpulannya bernilai Salah.

Logika deduktif bertugas **menjaga kebenaran (truth-preserving)** dari premis ke kesimpulan, bukan memeriksa fakta lapangan. Karena validitas hanya melarang satu kombinasi (`Semua Premis Benar` tetapi `Kesimpulan Salah`), tiga kombinasi lain tetap bisa terjadi pada argumen yang valid:

| Status Premis (Fakta Nyata) | Status Kesimpulan (Fakta Nyata) | Bisa Valid? | Bisa Sound? | Contoh Singkat |
| :--- | :--- | :---: | :---: | :--- |
| Semua Benar | Benar | **Ya** | **Ya** (hanya baris ini) | Semua mamalia berparu-paru; paus adalah mamalia ∴ paus berparu-paru. |
| Semua Benar | Salah | **TIDAK** | Tidak | Mustahil terjadi pada argumen valid (ini definisi tidak valid). |
| Ada yang Salah | Benar | **Ya** | Tidak | Semua burung adalah mamalia; paus adalah burung ∴ paus adalah mamalia. |
| Ada yang Salah | Salah | **Ya** | Tidak | Semua ikan bisa terbang; paus adalah ikan ∴ paus bisa terbang. |

### Apa Itu Soundness (Kesahihan Utuh)?

Sebuah argumen disebut **sound** jika memenuhi dua syarat sekaligus:

1. Strukturnya **valid**, dan
2. Semua premisnya **benar secara faktual** di dunia nyata.

Di soal silogisme TIU CPNS, kamu hanya menguji **validitas murni**, bukan soundness. Perlakukan setiap premis di soal sebagai aturan baku di dalam soal tersebut, meskipun isinya terdengar aneh di dunia nyata.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

**1. Validitas Hampa (Vacuous Validity) dalam Logika Modern**

Definisi validitas modern hanya melarang satu hal: premis semua Benar, kesimpulan Salah. Akibatnya, dua kasus khusus berikut otomatis dihitung valid secara hampa di logika modern:

- Argumen dengan **premis yang saling bertentangan (kontradiktif)**, karena mustahil semua premisnya benar pada waktu yang sama.
- Argumen dengan **kesimpulan tautologi** (pernyataan yang selalu benar dalam kondisi apa pun), karena kesimpulannya mustahil bernilai salah.

**2. Akar Sullogismos Aristoteles vs. Validitas Deduktif Modern**

Dalam karya klasik Prior Analytics (I.2, 24b18–20), Aristoteles mendefinisikan **sullogismos** sebagai susunan pernyataan yang, setelah hal-hal tertentu ditetapkan sebagai premis, melahirkan sesuatu yang **berbeda** secara pasti semata-mata **karena** premis-premis tersebut demikian adanya.

Ada tiga perbedaan utama antara sullogismos Aristoteles dan validitas logika modern:

1. **Kesimpulan harus berbeda dari premis:** Aristoteles menolak argumen berulang seperti "P, maka P". Logika modern menganggapnya valid.
2. **Jumlah premis minimal dua:** Berdasarkan pembacaan standar para komentator kuno atas frasa jamak dalam teks Aristoteles, sullogismos membutuhkan minimal dua premis. Penarikan kesimpulan langsung dari satu premis bukan sullogismos, sedangkan logika modern menerima argumen satu premis.
3. **Syarat relevansi:** Aristoteles menolak premis yang tidak relevan atau premis kontradiktif yang dipakai untuk menyimpulkan hal sembarang (ex falso quodlibet). Hal ini berbeda dari konsep validitas hampa di logika modern.

</details>

## 4. Metode Kontra-Contoh (Cara Cepat Menggugurkan Opsi Jebakan)

Cara paling praktis untuk membuktikan bahwa sebuah argumen **tidak valid** adalah **Metode Kontra-Contoh (Counterexample Method)**.

Caranya: bayangkan **satu saja skenario tandingan** yang membuat semua premis bernilai Benar, tetapi kesimpulannya bernilai Salah. Jika kamu menemukan satu saja skenario seperti itu, argumen langsung terbukti tidak valid.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Kamu tidak perlu menghafal puluhan istilah sesat pikir berbahasa Latin untuk lulus ujian. Cukup pegang satu prinsip: argumen deduktif langsung gugur jika ada satu skenario tandingan yang mematuhi semua premis tetapi menyalahkan kesimpulan. Cara ini sangat cepat untuk mencoret opsi jawaban yang salah di ruang ujian.

### Aturan Wajib Kata "Sebagian" / "Beberapa"

Dalam logika formal dan TIU CPNS, kata **sebagian** atau **beberapa** selalu berarti **sekurang-kurangnya satu (bisa jadi semuanya)**, bukan "hanya sebagian saja".

**Contoh Penerapan Kontra-Contoh:**

- Premis: Sebagian siswa tidak memakai helm.
- Opsi kesimpulan yang diuji: Sebagian siswa memakai helm.
- Langkah uji kontra-contoh: Bayangkan sebuah kelas berisi 30 siswa, dan **seluruh 30 siswa tersebut tidak memakai helm**.
- Hasil uji: Pada skenario ini, premis "sebagian (minimal satu) siswa tidak memakai helm" tetap **Benar**. Namun, kesimpulan "sebagian siswa memakai helm" menjadi **Salah**.
- Keputusan: Opsi tersebut terbukti **tidak valid**.

## 5. Batas Tegas Deduksi vs. Induksi (Pembaruan TIU CPNS 2026)

Berdasarkan ketentuan seleksi terbaru tahun 2026, sub-materi Kemampuan Verbal TIU menghapus Analogi Verbal dan menyandingkan **Silogisme (Deduksi)** dengan **Penalaran Induktif**. Kamu wajib memisahkan dua cara berpikir ini sejak awal.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Soal deduksi dan soal induksi memiliki aturan main yang berbeda. Pada soal Silogisme (Deduksi), kamu dilarang menebak di luar premis dan harus mencari kesimpulan yang 100% pasti. Pada soal Penalaran Induktif, data yang diberikan bersifat sebagian, sehingga kamu justru diminta menilai kesimpulan mana yang paling kuat didukung oleh pola data. Jika kedua aturan ini tertukar, kamu akan terlalu kaku di soal induktif atau terlalu longgar di soal silogisme.

| Aspek | Penalaran Deduktif (Silogisme TIU) | Penalaran Induktif (TIU Verbal 2026) |
| :--- | :--- | :--- |
| **Tujuan** | Menarik kesimpulan yang **100% pasti benar** jika seluruh premisnya benar | Merumuskan pola, penjelasan, atau perkiraan yang **paling berpeluang benar** berdasarkan data |
| **Sifat Penilaian** | **Tegas dua pilihan:** Valid atau Tidak Valid | **Bertingkat (derajat kekuatan):** lemah, sedang, atau kuat bergantung pada bukti dan konteks |
| **Batas Informasi** | **Tertutup:** dilarang menambah asumsi atau pengetahuan di luar premis | **Terbuka pada data:** membandingkan pola, sampel, dan penjelasan terbaik dari fakta yang tersedia |
| **Istilah Mutu Utuh** | **Sound** (Valid + semua premis benar secara faktual) | **Kuat secara induktif (Inductively strong)**, atau disebut **Cogent** jika argumennya kuat dan semua premisnya benar |

## Ringkasan Wajib Ingat

1. **Argumen** terdiri dari premis (alasan) dan kesimpulan; satu kalimat "Jika P, maka Q" sendirian belum menjadi argumen.
2. **Validitas hanya soal struktur, bukan fakta dunia nyata.** Argumen disebut valid jika mustahil semua premisnya Benar sementara kesimpulannya Salah.
3. **Di TIU CPNS, dilarang menambah premis dari luar.** Perlakukan premis di soal sebagai aturan tertutup dan gunakan **Metode Kontra-Contoh** untuk menggugurkan opsi yang cacat.
4. Kata **sebagian / beberapa** dalam logika berarti **minimal satu, dan bisa saja semua**. Jangan pernah menyimpulkan "sebagian ya" hanya dari premis "sebagian tidak".
5. Kenali pola dukungan premis: **linear** (berantai), **branching** (dua atau lebih premis independen menopang satu kesimpulan yang sama), dan **joint** (premis bekerja bersama seperti di silogisme).
6. Pisahkan aturan **Deduksi** (kepastian 100%, dunia tertutup) dari **Induksi** (kekuatan peluang dari pola data).

<details>
<summary>Referensi & Lampiran Sumber Modul</summary>

- **Transkrip Kuliah *Think Again I: How to Understand Arguments*** (Duke University / Coursera): Segmen `TA1-03`, `TA1-04`, `TA1-06`, `TA1-12`, `TA1-13`, `TA1-22` s.d. `TA1-26`, dan `TA1-28`.
- **Transkrip Kuliah *Think Again III: How to Reason Inductively*** (Duke University / Coursera): Segmen `TA3-02`.
- **Stanford Encyclopedia of Philosophy (SEP):** [Aristotle's Logic (termasuk Seksi 3.2)](https://plato.stanford.edu/entries/aristotle-logic/).
- **Internet Encyclopedia of Philosophy (IEP):** [Critical Thinking](https://iep.utm.edu/critical-thinking/).
- **Regulasi Seleksi CPNS:** [KepmenPANRB No. 674 Tahun 2026](https://casn.pertanian.go.id/berkas/01a217a8-9b51-7758-9154-2bc118959bc9/2026kepmenpanrb674.pdf).

</details>

---

# Modul 2: Logika Proposisional, Konektif, dan Tabel Kebenaran

Modul ini membahas cara kerja pernyataan majemuk yang dihubungkan kata seperti **dan**, **atau**, **jika... maka...**, serta **tidak**. Semua rumus dijelaskan dengan simbol sederhana agar mudah diikuti langkah demi langkah.

## 1. Proposisi dan Konektif Kebenaran-Fungsional

**Proposisi** adalah satu unit pernyataan yang dapat bernilai **Benar (B)** atau **Salah (S)**. Proposisi ini berfungsi sebagai bahan penyusun premis dan kesimpulan.

**Konektif proposisional** adalah kata penghubung yang menggabungkan dua proposisi menjadi satu pernyataan majemuk baru.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Kalimat sehari-hari sering membawa emosi dan makna ganda. Dengan menyederhanakan setiap pernyataan menjadi dua nilai tegas (**Benar** atau **Salah**) serta memakai aturan penghubung yang pasti, kamu dapat menguji sah atau tidaknya argumen secara objektif tanpa dipengaruhi opini pribadi tentang topiknya.

### Apa Arti Kebenaran-Fungsional (Truth-Functional)?

Sebuah kata penghubung disebut **kebenaran-fungsional** jika nilai Benar/Salah dari kalimat gabungannya **100% ditentukan hanya oleh nilai Benar/Salah pernyataan penyusunnya**, tanpa melihat isi topiknya.

Perhatikan dua catatan penting berikut:

- **Negasi (`¬`, dibaca: "tidak")** adalah operator tunggal yang kebenaran-fungsional. Tugasnya hanya membalik nilai: Benar menjadi Salah, dan Salah menjadi Benar.
- **Tidak semua kata hubung bersifat kebenaran-fungsional.** Contoh yang **bukan** kebenaran-fungsional:
  - Kata "dan" yang menyatakan tindakan timbal balik dalam satu kesatuan, seperti "Jack dan Jill akhirnya berbicara satu sama lain".
  - Ungkapan keyakinan seperti "Saya percaya bahwa...".
  - Hubungan urutan waktu atau sebab-akibat, seperti "Andi lulus **lalu** bekerja" atau "Hujan turun **karena** awan jenuh". Nilai kebenarannya tidak cukup ditentukan hanya dari benar-salah tiap klausa secara terpisah.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

**Akar Sejarah Mazhab Stoa vs. Logika Proposisional Modern**

Logika proposisional pertama kali disusun oleh mazhab filsafat Stoa, yang dipelopori oleh **Chrysippus** (sekitar 280–207 SM), melalui 5 bentuk argumen dasar (*indemonstrables*).

Ada satu perbedaan besar antara logika Stoa dan logika modern yang tidak boleh dicampur:

- **Disjungsi ("atau") versi Stoa bersifat eksklusif dan non-kebenaran-fungsional.** Artinya, dua pilihan tersebut harus saling meniadakan di dunia nyata sehingga mustahil keduanya benar bersamaan. Karena itu, bentuk ke-4 Stoa ("Entah P atau Q; P terjadi; maka bukan Q") **valid di logika Stoa** (sesuai model eksklusif `P ⊕ Q`).
- **Disjungsi ("atau") versi modern bersifat inklusif (`P ∨ Q`).** Artinya, minimal satu benar, dan **boleh keduanya benar bersamaan**. Oleh sebab itu, pola "P atau Q; P benar; maka bukan Q" **tidak valid di logika modern**, karena gagal saat `P = B` dan `Q = B`.

</details>

## 2. Tabel Kebenaran Induk (5 Operator Inti + Pembanding Eksklusif)

Tabel berikut menampilkan semua kombinasi nilai kebenaran untuk dua pernyataan `P` dan `Q`. Tabel ini mencakup 5 operator inti logika modern ditambah satu kolom pembanding eksklusif (`P ⊕ Q`).

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Banyak pemula bingung mengapa kalimat "Jika P, maka Q" tetap bernilai **Benar** saat P bernilai **Salah**. Bayangkan aturan ini: "Jika kamu mendapat nilai 90 (P), kamu mendapat bonus (Q)." Satu-satunya kejadian yang membuktikan janji itu **dilanggar (Salah)** adalah ketika kamu benar-benar mendapat nilai 90 (`B`), tetapi **tidak** diberi bonus (`S`). Jika nilaimu tidak 90 (`S`), janji tersebut tidak pernah dilanggar, sehingga status aturannya tetap **Benar**. Dengan memahami prinsip "janji yang tidak dilanggar" ini, kamu tidak perlu menghafal tabel secara paksa.

| P | Q | Negasi (`¬P`) | Konjungsi (`P ∧ Q`) | Disjungsi Inklusif (`P ∨ Q`) | Kondisional (`P → Q`) | Bikondisional (`P ↔ Q`) | Eksklusif (`P ⊕ Q`) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **B** | **B** | S | **B** | **B** | **B** | **B** | S |
| **B** | **S** | S | S | **B** | **S** | S | **B** |
| **S** | **B** | B | S | **B** | **B** (hampa) | S | **B** |
| **S** | **S** | B | S | S | **B** (hampa) | **B** | S |

### Aturan Kunci Setiap Operator

1. **Konjungsi (`P ∧ Q`, dibaca: "P dan Q"):**
   Hanya bernilai **Benar** jika kedua pernyataan Benar. Jika `P` Benar dan `Q` Benar, maka `P ∧ Q` pasti Benar. Sebaliknya, jika `P ∧ Q` Benar, maka `P` pasti Benar (dan `Q` pasti Benar).

2. **Disjungsi Inklusif (`P ∨ Q`, dibaca: "P atau Q"):**
   Hanya bernilai **Salah** jika kedua pernyataan Salah. Jika `P` Benar, maka `P ∨ Q` otomatis Benar. Namun, dari `P ∨ Q` saja, kamu **tidak boleh** langsung menyimpulkan `P` benar tanpa informasi bahwa `Q` salah.

3. **Pentingnya Tanda Kurung dan Urutan:**
   - Operator `∧` dan `∨` boleh ditukar posisinya (`P ∧ Q` setara dengan `Q ∧ P`) dan boleh dikelompokkan ulang selama operatornya sama.
   - Jika mencampur `∧` dan `∨`, tanda kurung wajib jelas karena hasilnya berbeda: `(P ∧ Q) ∨ R` berbeda dengan `P ∧ (Q ∨ R)` pada **2 dari 8 baris** tabel kebenaran, yaitu saat `(P = S, Q = B, R = B)` dan `(P = S, Q = S, R = B)`.
   - **Kondisional (`→`) TIDAK boleh ditukar posisinya dan TIDAK boleh diubah tanda kurungnya:**
     - `P → Q` tidak setara dengan `Q → P` (berbeda pada **2 dari 4 baris**).
     - `(P → Q) → R` tidak setara dengan `P → (Q → R)` (berbeda pada **2 dari 8 baris**).

4. **Kondisional Material (`P → Q`, dibaca: "Jika P, maka Q"):**
   Hanya bernilai **Salah** di 1 baris saja, yaitu saat `P = B` dan `Q = S`. Saat syarat depan `P` bernilai Salah (baris `S, B` dan `S, S`), kalimat `P → Q` otomatis bernilai **Benar secara hampa (vacuously true)** karena syaratnya tidak dilanggar.
   Bentuk ini memiliki dua padanan yang 100% setara:
   `P → Q  ≡  ¬(P ∧ ¬Q)  ≡  ¬P ∨ Q`
   Karena aturan kebenaran-fungsional ini, kalimat yang terdengar aneh dalam obrolan (seperti "Jika 2 + 2 = 4, maka Pierre adalah ibu kota South Dakota") tetap bernilai **Benar** selama tidak jatuh pada baris `P = B, Q = S`.

5. **Bikondisional (`P ↔ Q`, dibaca: "P jika dan hanya jika Q"):**
   Bernilai **Benar** tepat ketika `P` dan `Q` memiliki nilai kebenaran yang sama (sama-sama Benar atau sama-sama Salah). Bentuk ini setara dengan gabungan implikasi dua arah: `(P → Q) ∧ (Q → P)`.

## 3. Syarat Cukup vs. Syarat Perlu dalam Bahasa Sehari-hari

Kalimat syarat tidak selalu ditulis memakai pola rapi "Jika P, maka Q". Selain itu, kalimat pengandaian masa lalu yang tidak terjadi (seperti "Seandainya tadi hujan...") bukan termasuk kondisional kebenaran-fungsional.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Dalam percakapan sehari-hari, banyak orang mengira "P jika Q" sama dengan "P hanya jika Q". Padahal, arah panah logikanya saling berlawanan. Jika arah panah tertukar satu kali saja, seluruh rantai silogisme akan ikut terbalik. Tabel di bawah berfungsi sebagai panduan cepat untuk menentukan mana syarat cukup dan mana syarat perlu.

### Panduan Translasi Wajib untuk TIU CPNS

Perhatikan perbedaan tajam antara baris 2 dan baris 3 pada tabel berikut:

| Redaksi Bahasa Indonesia / Inggris | Bentuk Formal | Peran P dan Q |
| :--- | :---: | :--- |
| **Jika** P, **maka** Q | `P → Q` | P = syarat cukup; Q = syarat perlu |
| P **jika** Q (P *if* Q) | `Q → P` | Q = syarat cukup; P adalah akibat (konsekuen) |
| P **hanya jika** Q (P *only if* Q) | `P → Q` | Q = syarat perlu; **bukan** `Q → P` |
| P **jika dan hanya jika** Q (*iff*) | `P ↔ Q` | P dan Q saling menjadi syarat perlu dan syarat cukup |
| P **terjadi kecuali** Q (P *unless* Q) | `¬Q → P` (atau `P ∨ Q`) | Batas aman: jika Q tidak terjadi, P pasti terjadi |
| P **tidak terjadi kecuali** Q | `¬Q → ¬P` (atau `P → Q`) | Batas aman: Q adalah syarat perlu agar P terjadi |

**Peringatan Jebakan Kata "Kecuali":** Translasi kata "kecuali" di atas adalah batas minimal yang pasti aman. Dalam obrolan biasa, "P terjadi kecuali Q" sering terasa berarti "jika Q terjadi, maka P tidak terjadi". Namun, di soal silogisme TIU, jangan menyimpulkan kebalikannya secara otomatis kecuali premis memakai kata "hanya jika" atau "jika dan hanya jika".

## 4. Uji Validitas Cepat dan 4 Bentuk Argumen Inti

Pada tabel kebenaran penuh, suatu argumen disebut **tidak valid** jika ada minimal 1 baris di mana semua premis Benar tetapi kesimpulan Salah. Jika ada 0 baris seperti itu, argumen disebut **valid**.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Menggambar 8 atau 16 baris tabel kebenaran terlalu lambat untuk ujian CAT CPNS. Metode Tabel Kebenaran Singkat (Short Truth-Table) menghemat waktu dengan langsung mencari satu celah kegagalan (`Premis = B, Kesimpulan = S`). Sementara itu, 4 bentuk valid inti (MP, MT, HS, DS) adalah pola dasar yang paling sering dipakai penyusun soal sehingga dapat langsung dikenali dalam hitungan detik.

### Cara Cepat: Tabel Kebenaran Singkat (Short Truth-Table)

Langkah menguji validitas tanpa menulis tabel penuh:

1. Langsung **paksa kesimpulan bernilai Salah (S)** dan **semua premis bernilai Benar (B)**.
2. Isi nilai huruf (`P`, `Q`, `R`) yang cocok dengan paksaan tersebut.
3. Jika kamu berhasil memberi nilai B/S tanpa ada pertentangan, berarti kamu menemukan **baris kontra-contoh**. Argumen terbukti **tidak valid**.
4. Jika muncul **percabangan** kemungkinan (misalnya dari premis "atau" atau kesimpulan "dan"), uji semua cabang. Argumen baru sah disebut **valid** jika **semua cabang** berakhir buntu atau saling bertentangan (kontradiksi).

### 4 Bentuk Argumen Valid Inti vs. 2 Sesat Pikir Kondisional

Hafalkan dan pahami batas tegas antara 4 pola valid dan 2 pola jebakan berikut:

| Nama Bentuk Argumen | Pola Formal | Status | Bukti / Baris Kontra-Contoh |
| :--- | :--- | :---: | :--- |
| **Modus Ponens (MP)** | `P → Q`, `P` ∴ `Q` | **VALID** | 0 kontra-contoh (hanya baris `P = B, Q = B` memenuhi semua premis) |
| **Modus Tollens (MT)** | `P → Q`, `¬Q` ∴ `¬P` | **VALID** | 0 kontra-contoh (hanya baris `P = S, Q = S` memenuhi semua premis) |
| **Silogisme Hipotetis (HS)** | `P → Q`, `Q → R` ∴ `P → R` | **VALID** | 0 kontra-contoh di seluruh 8 baris |
| **Silogisme Disjungtif (DS)** | `P ∨ Q`, `¬P` ∴ `Q` | **VALID** | 0 kontra-contoh (hanya baris `P = S, Q = B` memenuhi semua premis) |
| **Menegaskan Konsekuen (Affirming the Consequent)** | `P → Q`, `Q` ∴ `P` | **TIDAK VALID** | Gagal di baris `P = S, Q = B` (semua premis B, kesimpulan S) |
| **Mengingkari Anteseden (Denying the Antecedent)** | `P → Q`, `¬P` ∴ `¬Q` | **TIDAK VALID** | Gagal di baris `P = S, Q = B` (semua premis B, kesimpulan S) |

## 5. Hukum Ekuivalensi, De Morgan, dan Kontraposisi

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Pembuat soal TIU jarang menuliskan kesimpulan dengan kalimat yang sama persis seperti di premis. Jawaban benar sering disamarkan menjadi kalimat lain yang maknanya 100% setara (ekuivalen). Contohnya, menyangkal syarat "lulus administrasi DAN lulus ujian tertulis" berarti "tidak lulus administrasi ATAU tidak lulus ujian tertulis" (Hukum De Morgan), bukan berarti gagal di keduanya. Tanpa memahami ekuivalensi, kamu bisa mengira jawaban benar tidak tersedia di pilihan A–E.

Empat aturan ekuivalensi yang paling sering muncul di soal TIU CPNS:

1. **Hukum De Morgan 1 (Ingkaran "Dan"):**
   `¬(P ∧ Q)  ≡  ¬P ∨ ¬Q`
   Menyangkal bahwa "keduanya terjadi" berarti **minimal satu tidak terjadi**.

2. **Hukum De Morgan 2 (Ingkaran "Atau"):**
   `¬(P ∨ Q)  ≡  ¬P ∧ ¬Q`
   Menyangkal bahwa "salah satu terjadi" berarti **keduanya tidak terjadi**.

3. **Kontraposisi (Pembalikan Implikasi yang Sah):**
   `P → Q  ≡  ¬Q → ¬P`
   Ini adalah satu-satunya cara membalik kalimat "Jika P, maka Q" secara sah: balik posisinya sekaligus beri negasi pada keduanya. Jangan tertukar dengan konvers (`Q → P`) atau invers (`¬P → ¬Q`) yang tidak setara.

4. **Ingkaran Implikasi:**
   `¬(P → Q)  ≡  P ∧ ¬Q`
   Untuk menyangkal kalimat "Jika P, maka Q", cukup tunjukkan satu keadaan ketika **P terjadi, tetapi Q tidak terjadi**.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

**Posisi Tiga Hukum Dasar Berpikir (Three Laws of Thought)**

Dalam buku logika klasik, dikenal tiga hukum terkenal yang dalam notasi proposisional ditulis sebagai berikut:

- **Hukum Identitas:** `P → P` (bernilai Benar di semua baris).
- **Hukum Non-Kontradiksi:** `¬(P ∧ ¬P)` (bernilai Benar di semua baris).
- **Hukum Penyisihan Jalan Tengah:** `P ∨ ¬P` (bernilai Benar di semua baris).

Dalam logika modern, ketiganya bukan aturan khusus yang berdiri di atas sistem logika, melainkan tiga contoh paling terkenal dari **tautologi**, yaitu pernyataan yang selalu bernilai Benar pada setiap baris tabel kebenaran.

</details>

## Ringkasan Wajib Ingat

1. **Kondisional (`P → Q`) hanya bernilai Salah di satu kondisi:** saat `P = B` dan `Q = S`. Selain itu, nilainya selalu Benar.
2. **Arah panah wajib teliti:** "P jika Q" ditulis `Q → P`, sedangkan "P hanya jika Q" ditulis `P → Q`.
3. **Kuasai 4 bentuk valid inti:** Modus Ponens (`P → Q, P ∴ Q`), Modus Tollens (`P → Q, ¬Q ∴ ¬P`), Silogisme Hipotetis (`P → Q, Q → R ∴ P → R`), dan Silogisme Disjungtif (`P ∨ Q, ¬P ∴ Q`).
4. **Hindari 2 jebakan kondisional:** Menegaskan Konsekuen (`P → Q, Q ∴ P`) dan Mengingkari Anteseden (`P → Q, ¬P ∴ ¬Q`) sama-sama tidak valid (gagal saat `P = S, Q = B`).
5. **Gunakan 4 ekuivalensi kunci** untuk membaca opsi jawaban yang disamarkan: De Morgan 1 (`¬(P ∧ Q) ≡ ¬P ∨ ¬Q`), De Morgan 2 (`¬(P ∨ Q) ≡ ¬P ∧ ¬Q`), Kontraposisi (`P → Q ≡ ¬Q → ¬P`), dan Ingkaran Implikasi (`¬(P → Q) ≡ P ∧ ¬Q`).

<details>
<summary>Referensi & Lampiran Sumber Modul</summary>

- **Transkrip Kuliah *Think Again II: How to Reason Deductively*** (Duke University / Coursera): Seluruh 14 transkrip Logika Proposisional, segmen `TA2-02` s.d. `TA2-15`.
- **Stanford Encyclopedia of Philosophy (SEP):** [Ancient Logic (termasuk Seksi 5.4)](https://plato.stanford.edu/entries/logic-ancient/).
- **Internet Encyclopedia of Philosophy (IEP):** [Propositional Logic](https://iep.utm.edu/propositional-logic-sentential-logic/) dan [Aristotle's Logic](https://iep.utm.edu/2011/09/) (serta referensi Copi Bab 8.10 untuk *Three Laws of Thought*).
- **Buku Teks Terbuka *forall x: Calgary*:** [Halaman Utama](https://forallx.openlogicproject.org/) dan [Versi HTML (Bab 14–15 tentang Short Truth-Table)](https://forallx.openlogicproject.org/html/).

</details>

---

# Modul 3: Proposisi Kategorikal, Distribusi Term, dan Aturan Bahasa Logika

Modul ini membahas cara mengubah kalimat sehari-hari menjadi 4 bentuk kalimat baku dalam logika kategorikal. Dengan bentuk baku tersebut, kamu bisa memeriksa hubungan antar-kelompok secara pasti tanpa terjebak kebiasaan obrolan harian.

## 1. Empat Bentuk Kalimat Baku (A, E, I, O)

Logika kategorikal menguji hubungan antara dua kelompok: **Subjek ($S$)** dan **Predikat ($P$)**. Hubungan itu ditentukan oleh kata penunjuk jumlah (*kuantor*), yaitu **semua**, **tidak ada**, atau **sebagian**.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Kalimat bahasa Indonesia sangat beragam. Membakukan kalimat ke 4 pola (A, E, I, O) berguna agar semua soal dapat diuji memakai satu set aturan yang sama. Selain itu, konsep **distribusi term** menjawab satu pertanyaan sederhana: *"Apakah kalimat ini berlaku untuk seluruh anggota kelompok tersebut, atau hanya sebagian?"* Di Modul 4, kamu dilarang menarik kesimpulan tentang *seluruh* anggota kelompok jika premisnya hanya membahas *sebagian*.

Berikut tabel lengkap 4 bentuk kalimat baku kategorikal:

| Kode | Nama Bentuk | Kalimat Baku | Kuantitas | Kualitas | Term Terdistribusi | Cara Gambar di Diagram Venn ($S, P$) |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **A** | Universal Afirmatif | **Semua $S$ adalah $P$** | Universal | Afirmatif | **Subjek ($S$)** | **Arsir** daerah $S$ yang di luar $P$ ($S \setminus P$) |
| **E** | Universal Negatif | **Tidak ada $S$ yang $P$** | Universal | Negatif | **Subjek ($S$) & Predikat ($P$)** | **Arsir** daerah irisan $S$ dan $P$ ($S \cap P$) |
| **I** | Partikular Afirmatif | **Sebagian $S$ adalah $P$** | Partikular | Afirmatif | *(Tidak ada)* | Tulis **`X`** di daerah irisan $S$ dan $P$ ($S \cap P$) |
| **O** | Partikular Negatif | **Sebagian $S$ bukan $P$** | Partikular | Negatif | **Predikat ($P$)** | Tulis **`X`** di daerah $S$ yang di luar $P$ ($S \setminus P$) |

### Apa Arti "Term Terdistribusi"?

Suatu term disebut **terdistribusi** jika kalimat tersebut memberi keterangan tentang **seluruh** anggota kelompok itu.

* **Bentuk A (*Semua $S$ adalah $P$*):** Kita tahu informasi tentang seluruh $S$, tetapi tidak tentang seluruh $P$. Jadi, hanya **$S$** yang terdistribusi.
* **Bentuk E (*Tidak ada $S$ yang $P$*):** Seluruh $S$ dipisahkan dari seluruh $P$, dan seluruh $P$ dipisahkan dari seluruh $S$. Jadi, **$S$ dan $P$** keduanya terdistribusi.
* **Bentuk I (*Sebagian $S$ adalah $P$*):** Kita hanya menyebut sebagian $S$ dan sebagian $P$. Jadi, **tidak ada** term yang terdistribusi.
* **Bentuk O (*Sebagian $S$ bukan $P$*):** Sebagian $S$ dikeluarkan dari **seluruh** kelompok $P$. Jadi, hanya **$P$** yang terdistribusi.

## 2. Aturan Eksistensi dan Hubungan Antar-Bentuk (*Square of Opposition*)

Dalam logika modern (disebut **logika Boolean**), kalimat universal (**A** dan **E**) **tidak otomatis menjamin** bahwa anggota kelompok subjek benar-benar ada di dunia nyata.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Perhatikan papan aturan: *"Semua kendaraan yang parkir di trotoar akan diderek."* Kalimat aturan itu tetap benar meskipun hari ini tidak ada satu pun kendaraan yang parkir di trotoar. Karena itu, logika modern tidak langsung menganggap kelompok subjek pasti memiliki anggota.

Aturan ini memengaruhi 4 hubungan pada bagan *Square of Opposition* (Persegi Pertentangan):

| Hubungan | Pasangan | Arti Hubungan | Berlaku di Logika Modern (Boolean)? |
| :--- | :---: | :--- | :---: |
| **Kontradiktoris** | **A ↔ O** dan **E ↔ I** | Nilai kebenaran selalu berlawanan. Jika yang satu Benar, pasangannya pasti Salah. | **YA (selalu berlaku)** |
| **Kontraris** | **A ↔ E** | Tidak bisa sama-sama Benar (tetapi bisa sama-sama Salah). | **TIDAK** (jika $S$ kosong, A dan E bisa sama-sama Benar) |
| **Subkontraris** | **I ↔ O** | Tidak bisa sama-sama Salah (bisa sama-sama Benar). | **TIDAK** (jika $S$ kosong, I dan O sama-sama Salah) |
| **Subalternasi** | **A → I** dan **E → O** | Jika universal Benar, partikularnya otomatis Benar. | **TIDAK** (keliru jika kelompok $S$ ternyata kosong) |

Pada Diagram Venn, hubungan **Kontradiktoris** sangat mudah dikenali. **Arsiran** (daerah kosong) pada satu bagian selalu berlawanan langsung dengan tanda **`X`** (minimal ada 1 anggota) pada bagian yang sama.

> **Strategi Jika Kunci Bimbel Berbeda dari Logika Boolean Ketat**
> Sebagian bank soal atau modul bimbingan belajar masih memakai logika tradisional yang mengasumsikan semua kelompok pasti punya anggota (*existential import*). Agar aman saat ujian, ikuti dua langkah berurutan ini:
> 1. **Selalu cari opsi yang valid secara Boolean ketat terlebih dahulu.**
> 2. **Hanya jika tidak ada satu pun opsi valid ketat di pilihan A–E**, barulah pertimbangkan opsi yang valid dengan asumsi eksistensi (*existential import*) sebagai kandidat cadangan.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

### Catatan Historis: Perbedaan Logika Tradisional, Aristoteles, dan Boolean

* **Logika Tradisional (abad ke-19):** Mengasumsikan seluruh kategori yang dibahas selalu memiliki minimal satu anggota (*non-empty terms*). Dengan asumsi ini, dari *Semua $S$ adalah $P$* (**A**) boleh langsung diturunkan *Sebagian $S$ adalah $P$* (**I**) melalui aturan *subalternation*.
* **Catatan Historis tentang Rumusan Asli Aristoteles:** Pada rumusan asli Aristoteles, proposisi **O** ditulis sebagai *"Not every $S$ is $P$"* (*Tidak setiap $S$ adalah $P$*). Dalam formulasi tersebut, struktur *Square of Opposition* tidak otomatis runtuh oleh kelas kosong sebagaimana versi tradisional abad ke-19.
* **Notasi Kuantor Modern ($\forall, \exists$):**
  * **A:** $\forall x(Sx \to Px)$
  * **E:** $\forall x(Sx \to \neg Px)$
  * **I:** $\exists x(Sx \land Px)$
  * **O:** $\exists x(Sx \land \neg Px)$

</details>

## 3. Inferensi Langsung: Konversi, Obversi, dan Kontraposisi

**Inferensi langsung** adalah cara menarik kesimpulan yang setara hanya dari **1 kalimat premis**. Ada tiga operasi resmi yang bisa kamu gunakan: **Konversi**, **Obversi**, dan **Kontraposisi**.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Kalimat *"Semua kucing adalah mamalia"* (A) tidak boleh dibalik menjadi *"Semua mamalia adalah kucing"*. Sebaliknya, *"Tidak ada kucing yang ikan"* (E) dan *"Sebagian dokter adalah ASN"* (I) tetap benar jika dibalik. Tabel di bawah membantu kamu mengubah bentuk premis dengan aman agar mudah disambungkan dengan premis lain.

| Operasi | Langkah Mengubah | Bentuk **A** (*Semua $S$ adalah $P$*) | Bentuk **E** (*Tidak ada $S$ yang $P$*) | Bentuk **I** (*Sebagian $S$ adalah $P$*) | Bentuk **O** (*Sebagian $S$ bukan $P$*) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Konversi** | Tukar posisi $S \leftrightarrow P$ | **TIDAK SAH** | **SAH** (*Tidak ada $P$ yang $S$*) | **SAH** (*Sebagian $P$ adalah $S$*) | **TIDAK SAH** |
| **Obversi** | Ubah kualitas (A↔E, I↔O) dan ganti $P$ menjadi $\text{non-}P$ | **SAH** (*Tidak ada $S$ yang $\text{non-}P$*) | **SAH** (*Semua $S$ adalah $\text{non-}P$*) | **SAH** (*Sebagian $S$ bukan $\text{non-}P$*) | **SAH** (*Sebagian $S$ adalah $\text{non-}P$*) |
| **Kontraposisi** | Tukar $S \leftrightarrow P$ lalu negasikan keduanya ($\text{non-}P, \text{non-}S$) | **SAH** (*Semua $\text{non-}P$ adalah $\text{non-}S$*) | **TIDAK SAH** | **TIDAK SAH** | **SAH** (*Sebagian $\text{non-}P$ bukan $\text{non-}S$*) |

Aturan praktis yang paling penting: **Konversi hanya sah untuk E dan I**. Membalik **A** (*"Semua mahasiswa Duke adalah atlet NFL"* menjadi *"Semua atlet NFL adalah mahasiswa Duke"*) atau membalik **O** (*"Sebagian mamalia bukan anjing"* menjadi *"Sebagian anjing bukan mamalia"*) adalah **tidak sah**.

## 4. Dua Perbedaan Utama Bahasa Harian vs. Logika Formal

Banyak kesalahan di soal silogisme muncul karena kebiasaan obrolan sehari-hari berbeda dengan aturan logika formal.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Dalam percakapan harian, kita sering menebak informasi tambahan yang tidak diucapkan secara langsung. Dalam logika formal, kita hanya boleh menyimpulkan informasi yang benar-benar dijamin oleh kalimat premis. Memahami dua perbedaan berikut membantu kamu menghindari jebakan pilihan ganda.

### 1. Arti Kata "Sebagian"

* **Di obrolan harian:** Jika seseorang berkata *"Sebagian siswa tidak memakai helm"*, pendengar biasanya langsung mengira *"sebagian siswa lainnya memakai helm"*.
* **Di logika formal:** Kata **"sebagian"** hanya berarti **"minimal satu"** (bisa satu orang, bisa separuh, atau bisa saja 100% seluruhnya).
* **Aturan wajib:** Dari *"Sebagian $S$ bukan $P$"* (**O**), kamu **tidak boleh** menyimpulkan *"Sebagian $S$ adalah $P$"* (**I**). Sebaliknya, dari **I**, kamu juga **tidak boleh** menyimpulkan **O**.

### 2. Larangan Membalik Kalimat "Semua $S$ adalah $P$"

* **Kesalahan umum:** Menganggap *"Semua $S$ adalah $P$"* memiliki arti yang sama dengan *"Semua $P$ adalah $S$"*.
* **Aturan wajib:** Pada Diagram Venn, *"Semua $S$ adalah $P$"* hanya mengosongkan bagian $S$ yang berada di luar $P$. Bagian $P$ yang berada di luar $S$ tetap boleh berisi anggota, sehingga posisinya tidak boleh ditukar.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

### Penjelasan Riset Psikologi & Pragmatika Bahasa

1. ***Gricean Implicature* pada Kata "Sebagian":** Dalam prinsip percakapan harian (*Grice's Maxim of Quantity*), pembicara diharapkan memberi informasi selengkap mungkin. Jika semua siswa tidak memakai helm, pembicara akan berkata *"semua"*, bukan *"sebagian"*. Karena itulah pendengar mengira *"sebagian"* berarti *"tidak semua"*. Di logika formal, menarik **I** dari **O** (atau **O** dari **I**) disebut sesat pikir ***illicit subcontrary***. Riset empiris oleh Roberts, Newstead, & Griggs (2001) menunjukkan bahwa efek implikatur Gricean murni paling kuat pada inferensi satu premis, sedangkan pada silogisme penuh efek ini sering muncul bersamaan dengan kesalahan konversi (*reversible Gricean*).
2. ***Conversion Error*:** Chapman & Chapman (1959) mendokumentasikan kecenderungan sistematis peserta uji untuk memperlakukan proposisi **A** (*Semua $S$ adalah $P$*) dan **O** (*Sebagian $S$ bukan $P$*) seolah-olah simetris dua arah seperti **E** dan **I**.

</details>

## 5. Mengubah Kalimat Individu dan Kalimat Negatif ke Bentuk Baku

Banyak soal tidak memakai kata *"semua"*, *"sebagian"*, atau *"tidak ada"* secara langsung. Gunakan panduan berikut untuk menerjemahkannya ke bentuk A, E, I, atau O.

### 1. Kalimat tentang Satu Individu (Pisahkan Dua Pola Ini)

* **Pola A — Menjelaskan sifat langsung satu orang:**
  * Contoh: *"Ardi adalah analis kebijakan."*
  * Terjemahkan ke bentuk **A** (universal dengan kelompok beranggota tunggal): *"Semua individu yang identik dengan Ardi adalah analis kebijakan."*
  * **Jangan** dipetakan ke bentuk **I**, karena subjeknya menjadi tidak terdistribusi dan ingkarannya menjadi keliru.
* **Pola I — Menjelaskan benda atau tindakan milik seseorang:**
  * Contoh: *"Mary memiliki Ferrari."*
  * Terjemahkan ke bentuk **I** dengan subjek himpunan benda milik orang tersebut: *"Sebagian barang milik Mary adalah mobil Ferrari."*

### 2. Membedakan "Semua... Tidak..." dengan "Tidak Semua..."

* **"Semua $S$ tidak/bukan $P$"** diterjemahkan sebagai **E** (*Tidak ada $S$ yang $P$*). Contoh: *"Semua peraih Nobel tidak kecanduan alkohol"* berarti *"Tidak ada peraih Nobel yang pecandu alkohol"*.
* **"Tidak semua $S$ adalah $P$"** diterjemahkan sebagai **O** (*Sebagian $S$ bukan $P$*).

> **Catatan tentang Bahasa Sastra vs. Soal Ujian**
> Dalam ungkapan sehari-hari atau peribahasa, kalimat *"Semua yang berkilau tidaklah emas"* kadang dimaksudkan sebagai **O** (*Tidak semua yang berkilau adalah emas*). Namun, pada soal logika deduktif baku TIU, gunakan aturan tegas: **"Semua $S$ tidak/bukan $P$" = E**, sedangkan **"Tidak semua $S$ adalah $P$" = O**.

## Ringkasan Wajib Ingat

1. **Empat bentuk baku & distribusi term:** **A** mendistribusikan $S$; **E** mendistribusikan $S$ dan $P$; **I** tidak mendistribusikan apa pun; **O** mendistribusikan $P$.
2. **Hanya Kontradiktoris yang selalu berlaku:** Pada logika modern (Boolean), hanya pasangan **A ↔ O** dan **E ↔ I** yang selalu berlawanan nilai kebenarannya.
3. **Aturan balik kalimat (Konversi):** Hanya bentuk **E** dan **I** yang sah ditukar langsung posisi $S$ dan $P$-nya. Bentuk **A** dan **O** tidak boleh dibalik langsung (gunakan Kontraposisi untuk **A** dan **O**).
4. **Arti literal kata "sebagian":** Dalam logika formal, *"sebagian"* berarti *"minimal satu"*. Jangan pernah menyimpulkan **I** dari **O**, atau **O** dari **I**.
5. **Terjemahan kalimat khusus:** Predikasi langsung satu orang (*"Ardi adalah..."*) masuk ke bentuk **A**; *"Semua $S$ tidak $P$"* masuk ke **E**; *"Tidak semua $S$ adalah $P$"* masuk ke **O**.
6. **Prioritas ujian:** Selalu pilih jawaban yang valid secara Boolean ketat terlebih dahulu; baru pertimbangkan opsi dengan asumsi eksistensi jika tidak ada satu pun opsi valid ketat di pilihan A–E.

<details>
<summary>Referensi & Lampiran Sumber Modul</summary>

* Transkrip *Think Again II*: `[TA2-16]`, `[TA2-17]`, `[TA2-18]`, `[TA2-19]`, `[TA2-21]`, `[TA2-23]`, `[TA2-24]`.
* Transkrip *Think Again I*: `[TA1-11]`.
* [Stanford Encyclopedia of Philosophy (SEP): The Traditional Square of Opposition](https://plato.stanford.edu/entries/square/)
* [Stanford Encyclopedia of Philosophy (SEP): Implicature](https://plato.stanford.edu/entries/implicature/)
* [Internet Encyclopedia of Philosophy (IEP): Aristotle's Logic](https://iep.utm.edu/2011/09/)
* [Chapman, L. J., & Chapman, J. P. (1959). Atmosphere and conversion errors in syllogistic reasoning.](https://www.researchgate.net/publication/17218834_Atmosphere_and_conversion_errors_in_syllogistic_reasoning)
* [Roberts, M. J., Newstead, S. E., & Griggs, R. A. (2001). Quantifier interpretation and syllogistic reasoning.](https://www.tandfonline.com/doi/abs/10.1080/13546780143000008)
* Catatan validasi internal: Seluruh tabel inferensi langsung (Konversi, Obversi, Kontraposisi) telah diverifikasi pada seluruh 16 model diagram Venn 2-himpunan (Boolean).

</details>

---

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

---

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

---

# Modul 6: Penalaran Induktif TIU CPNS 2026

Modul ini membahas cara menilai kesimpulan yang ditarik dari data terbatas, pola pengamatan, analogi, dan hubungan sebab-akibat. Materi ini sesuai dengan subtes **Penalaran Induktif** pada TIU CPNS 2026.

## 1. Mengapa Logika Deduktif Tidak Cukup?

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Logika deduktif hanya bisa mengolah informasi yang sudah tertulis lengkap di premis. Dalam pekerjaan sehari-hari dan soal Penalaran Induktif CPNS 2026, kita sering harus menyimpulkan tren atau penyebab dari data yang belum lengkap. Penalaran induktif dipakai untuk mengukur seberapa **kuat** bukti mendukung suatu kesimpulan.

Berbeda dengan deduksi yang bersifat pasti (100% valid atau tidak valid), kesimpulan induktif memiliki dua sifat penting:

* **Bertingkat:** Kesimpulan bisa dinilai kuat atau lemah bergantung pada kualitas data pendukungnya.
* **Dapat gugur oleh data baru (*defeasible*):** Kesimpulan yang hari ini kuat bisa melemah atau berubah jika besok muncul bukti baru.

Standar "cukup kuat" juga bergantung pada **risiko kesalahan (*stakes*)**. Bukti yang cukup kuat untuk menebak siapa yang mengambil kue di meja belum tentu cukup kuat untuk menjatuhkan sanksi berat atau vonis hukum.

## 2. Generalisasi dari Sampel (Sampel ke Populasi)

Generalisasi induktif menarik kesimpulan dari **sebagian data yang diamati (sampel)** untuk menggambarkan **keseluruhan kelompok (populasi)**. Contoh: jika 2 dari 3 sampel produk di sebuah pabrik memenuhi standar, kita memperkirakan sekitar 2/3 seluruh produk pabrik itu memenuhi standar.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Kita jarang bisa memeriksa seluruh anggota populasi satu per satu karena keterbatasan waktu dan biaya. Agar kesimpulan tentang seluruh populasi akurat, sampel yang diambil harus mewakili populasi secara jujur dan tidak berat sebelah.

**3 Syarat Generalisasi yang Kuat:**

1. **Ukuran sampel memadai:** Semakin banyak sampel yang diamati, semakin kecil kemungkinan hasil hanya terjadi karena kebetulan.
2. **Sampel representatif (tidak bias):** Cara memilih sampel tidak boleh hanya mengambil kelompok tertentu saja. Waspadai bias pemilihan (*selection bias*) dan pelaporan sepihak.
3. **Variasi memadai:** Jika populasi terdiri atas kelompok yang beragam, sampel juga harus mencakup keberagaman tersebut.

## 3. Aplikasi Generalisasi ke Individu (Silogisme Statistik)

Setelah mengetahui pola pada populasi, kita sering memakainya untuk memprediksi **satu kasus atau individu tertentu**. Masalah muncul ketika satu individu masuk ke dua kelompok yang statistiknya bertentangan (*Conflicting Reference Classes*).

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Satu orang bisa termasuk dalam kelompok umum sekaligus kelompok khusus. Jika kamu hanya memakai data kelompok umum, informasi penting yang paling dekat dengan kondisi orang tersebut akan terbuang sehingga prediksimu meleset.

* **Contoh:** Data menunjukkan 95% dosen memakai sepatu saat mengajar. Di sisi lain, sebagian besar dosen kelas daring mengajar dari rumah tanpa memakai sepatu. Jika Pak Budi adalah dosen yang sedang mengajar kelas daring dari rumah, data mana yang harus dipakai?
* **Aturan Utama:** Selalu pilih **kelas referensi yang paling spesifik** yang masih memiliki data memadai. Untuk Pak Budi, gunakan data *dosen yang mengajar kelas daring*, bukan sekadar *dosen*.

## 4. Memilih Penjelasan Terbaik (IBE / Abduksi)

*Inference to the Best Explanation* (IBE) adalah cara menalar dengan mengamati beberapa fakta, lalu memilih hipotesis yang **paling baik menjelaskan seluruh fakta tersebut** dibanding pilihan penjelasan lainnya.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Satu kumpulan fakta selalu bisa dijelaskan oleh lebih dari satu dugaan. Tanpa kriteria yang jelas, orang mudah memilih penjelasan berdasarkan prasangka pribadi. Empat kriteria di bawah ini dipakai sebagai alat ukur objektif untuk membandingkan kandidat penjelasan.

**4 Kriteria Penjelasan Terbaik:**

1. **Cakupan data (*Explanatory Power*):** Mampu menjelaskan seluruh fakta yang ditemukan, bukan hanya sebagian.
2. **Konsistensi latar (*Plausibility*):** Tidak bertentangan dengan fakta lain yang sudah mapan dan terbukti.
3. **Kesederhanaan (*Simplicity*):** Membutuhkan paling sedikit asumsi tambahan yang belum terbukti. Sederhana berarti hemat asumsi liar, bukan sekadar kalimat paling pendek.
4. **Dapat diuji (*Testability*):** Menghasilkan prediksi nyata yang bisa dicek kebenarannya.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

Dalam literatur penalaran induktif (*Think Again III*), dua contoh klasik sering dipakai untuk melatih kriteria IBE:
* **Kepunahan dinosaurus:** Hipotesis tumbukan meteor besar di Semenanjung Yucatan lebih kuat dibanding letusan gunung berapi biasa karena mampu menjelaskan lapisan logam iridium global, kawah purba, dan pola fosil secara bersamaan (cakupan data lebih luas).
* **Ruang kelas kosong:** Jika seorang dosen yang dikenal sangat disiplin tidak berada di kelas yang kosong, dugaan *"dosen lupa jadwal"* bertabrakan dengan konsistensi latar. Dugaan *"jadwal kelas dipindahkan atau hari libur resmi"* lebih konsisten dengan fakta yang ada dan langsung dapat diuji.

</details>

## 5. Argumen dari Analogi

Argumen analogi membandingkan dua objek atau situasi yang memiliki kesamaan tertentu, lalu menyimpulkan keduanya kemungkinan besar juga memiliki kesamaan lain yang belum diamati.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Dua benda apa pun pasti punya kemiripan yang tidak penting, misalnya sama-sama berwarna biru atau berbentuk persegi. Oleh karena itu, kekuatan analogi tidak diukur dari banyaknya kemiripan, melainkan dari apakah kemiripan itu berhubungan langsung dengan sifat yang disimpulkan.

Analogi dinilai **kuat** jika memenuhi dua syarat:
1. Kesamaan dasarnya **relevan** secara langsung dengan kesimpulan yang ditarik.
2. Tidak ada perbedaan penting (*disanalogy*) yang menggugurkan kesimpulan tersebut.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

Contoh analogi lemah: *"Lukisan ini berbentuk persegi. Lukisan karya Cézanne juga berbentuk persegi. Jadi, lukisan ini karya Cézanne."* Bentuk kanvas tidak berhubungan dengan identitas pelukisnya, sehingga analogi ini gagal pada syarat relevansi.

</details>

## 6. Penalaran Kausal: 4 Uji Kausal dan Kondisi Kompleks

Untuk mencari penyebab suatu kejadian ($Y$), kita membedakan dua jenis syarat kausal:
* **Syarat cukup kausal:** Setiap kali $X$ ada, $Y$ selalu terjadi.
* **Syarat perlu kausal:** Tanpa $X$, $Y$ tidak pernah terjadi.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Dalam mencari penyebab, menggugurkan satu dugaan jauh lebih pasti daripada membuktikannya secara mutlak. Cukup satu kasus penyangkal yang sah untuk memastikan sebuah faktor bukan penyebab (Uji Negatif). Sebaliknya, Uji Positif hanya memperkuat dugaan secara induktif selama penyebab lain sudah disingkirkan.

| Jenis Uji | Kasus yang Dicari | Hasil yang Dibuktikan |
| :--- | :--- | :--- |
| **Uji Negatif Syarat Cukup** | Ada kasus di mana $X$ **ADA**, tetapi $Y$ **TIDAK terjadi**. | $X$ **pasti bukan** syarat cukup bagi $Y$. |
| **Uji Positif Syarat Cukup** | Banyak kasus beragam di mana $X$ ada lalu $Y$ selalu terjadi, dan kandidat lain sudah gugur. | Dukungan induktif kuat bahwa $X$ syarat cukup bagi $Y$. |
| **Uji Negatif Syarat Perlu** | Ada kasus di mana $X$ **TIDAK ADA**, tetapi $Y$ **TETAP terjadi**. | $X$ **pasti bukan** syarat perlu bagi $Y$. |
| **Uji Positif Syarat Perlu** | Banyak kasus beragam di mana $Y$ terjadi lalu $X$ selalu ada, dan kandidat lain sudah gugur. | Dukungan induktif kuat bahwa $X$ syarat perlu bagi $Y$. |

### Tiga Pola Penyebab Kompleks

Di dunia nyata, penyebab sering terdiri atas gabungan beberapa faktor:
* **Konjungtif ($X \land Z$):** Dua faktor harus hadir bersamaan agar $Y$ terjadi (masing-masing tidak cukup sendirian).
* **Disjungtif ($X \lor Z$):** Ada lebih dari satu jalur penyebab; kehadiran salah satu saja sudah cukup memicu $Y$.
* **Ketiadaan penghambat ($\neg W$):** Faktor $X$ baru memicu $Y$ jika tidak ada faktor penghambat $W$ (contoh: percikan api memicu kebakaran hanya jika alat pemadam otomatis tidak aktif).

## 7. Korelasi vs. Kausalitas dan 3 Sesat Pikir Kausal

**Korelasi** berarti dua hal sering muncul atau berubah bersamaan. **Kausalitas** berarti satu hal benar-benar menyebabkan hal lainnya.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Dua data yang naik bersamaan sering terlihat seperti hubungan sebab-akibat. Padahal, selain sebab-akibat langsung ($A \to B$), ada empat kemungkinan lain di balik korelasi. Memeriksa keempat kemungkinan ini mencegah kita menarik kesimpulan sebab-akibat yang keliru.

Empat kemungkinan lain di balik korelasi antara $A$ dan $B$:
1. **Kebetulan murni (*coincidence*).**
2. **Arah sebab-akibat terbalik ($B \to A$):** Bukan $A$ yang menyebabkan $B$, melainkan $B$ yang menyebabkan $A$.
3. **Faktor ketiga (*common cause / confounder*):** Ada faktor lain $C$ yang menggerakkan $A$ dan $B$ secara bersamaan (misalnya tinggi badan anak dan tinggi pohon yang ditanam saat ia lahir sama-sama bertambah karena faktor waktu).
4. **Sebab-akibat dua arah:** $A$ dan $B$ saling memengaruhi.

**3 Sesat Pikir Kausal yang Sering Muncul di Soal:**
1. ***Post hoc ergo propter hoc*:** Mengira hanya karena $A$ terjadi lebih dulu daripada $B$, maka $A$ pasti menyebabkan $B$.
2. ***Cum hoc ergo propter hoc*:** Mengira hanya karena $A$ dan $B$ terjadi bersamaan, maka salah satunya pasti menyebabkan yang lain.
3. **Arah Kausalitas Terbalik (*Reversed Causation*):** Mengira $A$ menyebabkan $B$, padahal $B$ yang menyebabkan $A$.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

Contoh klasik *Reversed Causation* dari *Think Again III*: Data pertandingan *football* menunjukkan korelasi kuat antara banyaknya operan jauh (*long passes*) dengan kekalahan tim. Kesimpulan keliru adalah mengira operan jauh menyebabkan tim kalah. Faktanya terbalik: tim yang sudah tertinggal skor terpaksa melakukan banyak operan jauh demi mengejar ketertinggalan waktu.

</details>

## 8. Contoh Soal Gaya CPNS 2026 (Penalaran Induktif)

Dua contoh berikut disusun mengikuti rumusan subtes Penalaran Induktif (mengidentifikasi pola dari data terpisah dan memilih penjelasan yang paling didukung fakta).

### Soal 1 — Identifikasi Pola/Tren dari Data Terpisah

Perhatikan catatan rata-rata waktu antre layanan cetak KTP di Dinas Kependudukan selama empat bulan berturut-turut:
* **Januari:** 4 loket buka, rata-rata 120 pemohon/hari, waktu antre rata-rata 45 menit.
* **Februari:** 4 loket buka, rata-rata 180 pemohon/hari, waktu antre rata-rata 70 menit.
* **Maret:** 6 loket buka, rata-rata 180 pemohon/hari, waktu antre rata-rata 40 menit.
* **April:** 6 loket buka, rata-rata 120 pemohon/hari, waktu antre rata-rata 25 menit.

Berdasarkan data terpisah tersebut, kesimpulan induktif mana yang paling kuat didukung oleh pola data?
* A. Penambahan jumlah pemohon tidak memengaruhi lama waktu antre.
* B. Penambahan jumlah loket yang dibuka cenderung menurunkan waktu antre pada jumlah pemohon yang sama.
* C. Waktu antre pada bulan Mei pasti di bawah 20 menit.
* D. Penambahan jumlah loket adalah penyebab meningkatnya jumlah pemohon harian.
* E. Semua pemohon pada bulan April dilayani tepat dalam waktu 25 menit.

**Kunci Jawaban:** **B**
**Pembahasan Singkat:** Bandingkan Februari vs. Maret (sama-sama 180 pemohon: loket naik dari 4 ke 6, antre turun dari 70 ke 40 menit) serta Januari vs. April (sama-sama 120 pemohon: loket naik dari 4 ke 6, antre turun dari 45 ke 25 menit). Opsi C dan E terlalu mutlak (*pasti* / *semua*), sedangkan A dan D bertentangan dengan pola data.

### Soal 2 — Pemilihan Penjelasan Terbaik (IBE)

Pada hari Senin pukul 09.00–11.00, sistem pendaftaran daring sebuah instansi mengalami tiga kejadian sekaligus: (1) jumlah pendaftar yang berhasil masuk turun 85%, (2) seluruh komputer kantor di gedung pusat masih dapat mengakses situs berita eksternal dengan normal, dan (3) log server pendaftaran mencatat 150.000 permintaan masuk per menit sejak pukul 08.55.

Penjelasan mana yang paling baik menjelaskan seluruh fakta tersebut?
* A. Jaringan internet di seluruh gedung pusat mengalami pemutusan kabel total.
* B. Masyarakat mendadak tidak berminat lagi mendaftar pada hari Senin.
* C. Server pendaftaran mengalami kelebihan beban trafik masuk sehingga gagal melayani sebagian besar pengguna.
* D. Seluruh petugas layanan lupa menyalakan komputer mereka pada pukul 09.00.
* E. Terjadi pemadaman listrik di seluruh wilayah kota sejak pagi hari.

**Kunci Jawaban:** **C**
**Pembahasan Singkat:** Opsi A dan E bertentangan dengan fakta (2) karena komputer gedung pusat masih bisa membuka situs lain. Opsi B dan D tidak menjelaskan fakta (3) mengenai lonjakan 150.000 permintaan per menit. Hanya opsi **C** yang menjelaskan ketiga fakta secara konsisten tanpa menambah asumsi liar.

## Ringkasan Wajib Ingat

1. Kesimpulan induktif tidak bersifat 100% mutlak, melainkan dinilai dari **kekuatan bukti** dan **dapat berubah** jika muncul data baru (*defeasible*).
2. Generalisasi yang kuat memerlukan sampel yang **cukup besar, tidak bias, dan bervariasi**.
3. Untuk memprediksi satu individu, selalu gunakan **kelas referensi yang paling spesifik** yang memiliki data memadai.
4. Penjelasan terbaik (IBE) harus mampu **mencakup seluruh fakta**, **konsisten dengan fakta mapan**, **paling sedikit memakai asumsi tambahan**, dan **dapat diuji**.
5. **Korelasi bukan kausalitas.** Selalu cek kemungkinan kebetulan, arah kausalitas terbalik, dan faktor ketiga sebelum menyimpulkan sebab-akibat.

<details>
<summary>Referensi & Lampiran Sumber Modul</summary>

* Transkrip Penalaran Induktif *Think Again III*: `[TA3-02]` s.d. `[TA3-19]`.
* Regulasi resmi materi Penalaran Induktif SKD CPNS 2026: [KepmenPANRB No. 674 Tahun 2026](https://casn.pertanian.go.id/berkas/01a217a8-9b51-7758-9154-2bc118959bc9/2026kepmenpanrb674.pdf).

</details>

---

# Modul 7: Kalibrasi Kognitif, Probabilitas, Teorema Bayes, dan Pengambilan Keputusan

Modul ini terbagi menjadi dua bagian. Bagian A melatih ketahanan terhadap jebakan psikologis dan kecepatan memilih strategi di ruang ujian CAT CPNS 2026. Bagian B membahas cara menghitung peluang, Teorema Bayes, dan pengambilan keputusan rasional secara langkah demi langkah.

## Bagian A: Kalibrasi Kognitif dan Strategi Eksekusi TIU CPNS 2026

Memahami aturan logika di Modul 1–6 belum cukup jika kamu masih sering terjebak oleh kebiasaan cepat otak saat waktu ujian berjalan mundur.

### 1. Bias Keyakinan (*Belief Bias*)

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Soal silogisme deduktif TIU CPNS tidak menguji pengetahuan IPA, IPS, atau wawasan umum. Soal ini menguji kedisiplinan kamu dalam menarik kesimpulan hanya dari premis yang tertulis di layar. Jika kamu memakai pengetahuan dunia nyata untuk menilai silogisme, kamu mudah tertipu oleh opsi yang terdengar benar tetapi tidak dijamin premis.

*Belief Bias* memicu dua jebakan utama:

* **Jebakan 1 — Menerima argumen cacat karena kesimpulannya benar di dunia nyata.**
  * *Contoh:* "Semua mamalia bernapas dengan paru-paru. Semua manusia bernapas dengan paru-paru. Jadi, semua manusia adalah mamalia."
  * *Analisis:* Kalimat kesimpulannya benar secara biologi, tetapi **argumen ini TIDAK VALID** (term tengah *"bernapas dengan paru-paru"* tidak terdistribusi). Buktinya, ganti kata *"manusia"* dengan **"komodo"**: kedua premis tetap benar, tetapi kesimpulan *"semua komodo adalah mamalia"* salah.
* **Jebakan 2 — Menolak argumen sah karena kesimpulannya terdengar aneh.**
  * *Contoh:* "Semua benda beroda adalah makanan. Semua mobil adalah benda beroda. Jadi, semua mobil adalah makanan."
  * *Analisis:* Kesimpulannya tidak masuk akal di dunia nyata, tetapi **argumen ini 100% VALID secara struktur**. Jika kedua premis diandaikan benar, kesimpulannya tidak mungkin salah.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

Fenomena *Belief Bias* didokumentasikan secara klasik oleh Jonathan St. B. T. Evans, Julie L. Barston, dan Paul Pollard (1983). Eksperimen mereka membuktikan bahwa ketika struktur logika bertabrakan dengan keyakinan faktual, sebagian besar peserta tes cenderung memercayai keyakinan pribadi dan mengabaikan validitas struktur premis.

</details>

### 2. Efek Atmosfer Kuantor (*Atmosphere Effect*)

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Di bawah tekanan waktu, otak cenderung menghemat tenaga dengan mencocokkan kata depan kalimat saja, tanpa mengecek hubungan himpunannya. Mengenali efek atmosfer membuat kamu berhenti sejenak setiap kali merasa tertarik pada opsi hanya karena kata depannya mirip dengan premis.

Dua pola refleks yang perlu kamu waspadai:
* Jika premis memakai kata **"Sebagian..."**, otak terdorong langsung memilih opsi yang dimulai dengan **"Sebagian..."**.
* Jika premis memakai kata **"Tidak..."** atau **"Bukan..."**, otak terdorong langsung memilih opsi yang juga negatif.

**Contoh Jebakan:** *"Sebagian ASN adalah dokter. Sebagian dokter bukan perokok."*
Atmosfer premis mendorong orang memilih *"Sebagian ASN bukan perokok"*. Padahal, dua premis partikular (*Sebagian* + *Sebagian*) **tidak dapat menghasilkan kesimpulan deduktif yang pasti**, karena semua ASN yang dokter bisa saja termasuk kelompok dokter yang perokok.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

Konsep *Atmosphere Effect* pertama kali diajukan oleh Robert S. Woodworth dan Saul B. Sells (1935), kemudian diuji bersama teori konversi oleh Ian Begg dan J. Peter Denny (1969). Meta-analisis modern oleh Sangeet Khemlani dan P. N. Johnson-Laird (2012) mengonfirmasi bahwa kesalahan kuantor dan model mental masih menjadi sumber galat terbesar dalam penalaran silogistik manusia.

</details>

### 3. Protokol Eksekusi Cepat dan Panduan Memilih Alat (Ritme SKD 110 Soal / 100 Menit)

Pada SKD CPNS 2026, kamu harus menyelesaikan **110 soal dalam 100 menit** (rata-rata sekitar 54 detik per soal). Agar waktu tidak habis, gunakan protokol 3 langkah (<45 detik):

1. **Tandai struktur utama:** Perhatikan kata kuantor (`Semua`, `Sebagian`, `Tidak ada`) dan penghubung (`Jika... maka...`, `Hanya jika`, `Kecuali`, `Atau`). Terjemahkan jebakan bahasa Indonesia sesuai Modul 5.
2. **Coret pelanggaran fatal:** Singkirkan opsi yang menyimpulkan dari 2 premis *"Sebagian"*, 2 premis negatif, atau membalik *"Semua $S$ adalah $P$"* menjadi *"Semua $P$ adalah $S$"*.
3. **Uji kontra-contoh singkat:** Untuk opsi tersisa, cari 1 skenario yang membuat semua premis benar tetapi opsi itu salah. Jika ketemu 1 skenario saja, opsi itu gugur.

#### Panduan Cepat: Kapan Memakai Diagram Venn, 6 Aturan, atau Tabel Kebenaran?

| Alat Uji | Kapan Paling Tepat Dipakai? | Estimasi Waktu di Ujian | Kapan Sebaiknya Tidak Dipakai? |
| :--- | :--- | :--- | :--- |
| **6 Aturan Silogisme** | Silogisme kategorikal standar 2 premis (*Semua / Sebagian / Tidak ada*) dan cek cepat pelanggaran fatal. | 15–30 detik | Saat soal berbentuk kalimat bersyarat (*Jika... maka...*, *Atau*, *Dan*). |
| **Diagram Venn (Sketsa 2–3 Lingkaran)** | Soal *"Sebagian"* yang membingungkan, pengecekan *Undistributed Middle*, atau saat ragu di antara 2 opsi tersisa. | 30–45 detik | Saat soal memiliki 4 kategori atau lebih (terlalu rumit digambar di kertas buram). |
| **Tabel Kebenaran (atau Substitusi Nilai B/S)** | Hanya saat latihan di rumah untuk membuktikan hukum *De Morgan* atau ekuivalensi kalimat majemuk yang rumit. | 60–120 detik (terlalu lama untuk 8 baris penuh di CAT) | Saat ujian berlangsung. Di ruang ujian, cukup uji 1 baris kontra-contoh (misal $P$ benar, $Q$ salah). |

#### Strategi 2 Tahap Menghadapi Perbedaan Konvensi Kunci (Boolean vs. Tradisional)

Sebagian bank soal Indonesia memakai logika modern (**Boolean ketat**), sedangkan sebagian lainnya memakai logika **tradisional** (*existential import*, yakni menganggap setiap kategori yang disebut pasti punya minimal 1 anggota). Gunakan strategi 2 tahap ini:

1. **Tahap 1 (Prioritas Utama — Boolean Ketat):** Cari dulu opsi yang 100% sah tanpa mengasumsikan himpunan pasti punya anggota. Jika tersedia (termasuk opsi *"tidak dapat disimpulkan"* saat premis universal ditarik ke partikular), pilih jawaban tersebut.
2. **Tahap 2 (Cadangan — Kandidat *Existential Import*):** Jika semua opsi Boolean ketat tidak tersedia di pilihan A–E, barulah pilih kandidat kesimpulan tradisional yang sah dengan asumsi kategori di premis memiliki minimal 1 anggota.

#### Mode-Switching CPNS 2026 (Deduktif vs. Induktif)

Karena TIU CPNS 2026 menguji **Silogisme** sekaligus **Penalaran Induktif**, pastikan kamu mengenali mode soal sejak kalimat pertama:

| Aspek | Mode Deduktif (Silogisme) | Mode Induktif (Penalaran Induktif) |
| :--- | :--- | :--- |
| **Target Utama** | Kesimpulan yang **100% pasti** mengikuti premis. | Kesimpulan/penjelasan yang **paling kuat** didukung data. |
| **Asumsi Luar** | **Dilarang keras** menambah informasi di luar premis. | Boleh menimbang konsistensi latar, kualitas sampel, dan kausalitas. |
| **Sifat Kesimpulan** | Mutlak (valid atau tidak valid). | Bertingkat dan dapat berubah jika ada data baru (*defeasible*). |
| **Alat Utama** | 6 Aturan, Diagram Venn, Kontraposisi, Kontra-Contoh. | Syarat Sampel, Kriteria Penjelasan Terbaik (IBE), 4 Uji Kausal. |

### 4. Peta Evaluasi Kesalahan Latihan (Bank 80 Soal)

Saat berlatih di aplikasi web bank 80 soal (`latihan_silogisme_cpns.html`), catat pola kesalahanmu dan kembali ke modul berikut:

| Gejala Kesalahan Saat Latihan | Kemungkinan Penyebab | Modul Rujukan |
| :--- | :--- | :--- |
| Membalik *"Jika $P$ maka $Q$"* menjadi *"Jika $Q$ maka $P$"* | Tertukar syarat perlu dan syarat cukup | Modul 2 & Modul 5 |
| Salah membaca *"hanya jika"*, *"kecuali"*, atau *"tidak semua"* | Terjebak kebiasaan bahasa sehari-hari | Modul 5 |
| Mengira *"Sebagian $S$ adalah $P$"* otomatis berarti *"Sebagian $S$ bukan $P$"* | Salah paham makna logis *"sebagian"* ($\ge 1$) | Modul 3 |
| Memilih opsi karena terdengar benar atau kata depannya mirip premis | *Belief Bias* & *Atmosphere Effect* | Modul 7 (Bagian A) |
| Salah pada silogisme 3 istilah (*Undistributed Middle* / *Illicit Major*) | Belum mengecek distribusi term tengah atau predikat | Modul 4 |

---

## Bagian B: Probabilitas, Teorema Bayes, dan Pengambilan Keputusan

Bagian ini melatih cara menghitung peluang secara tepat dan mengambil keputusan rasional saat hasil tidak pasti.

### 5. Mengapa Intuisi Probabilitas Sering Keliru

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Otak manusia terbiasa mencari pola cepat, bukan menghitung rasio jangka panjang. Akibatnya, tebakan spontan tentang peluang sering salah. Aturan probabilitas dipakai agar penilaian kita didasarkan pada hitungan yang terukur, bukan sekadar firasat.

Tiga jebakan intuisi yang paling sering terjadi:

1. **Bias Keterwakilan (*Representativeness*):** Dalam permainan kartu poker, orang merasa kombinasi *"4 kartu Ratu + 1 kartu As"* lebih mustahil muncul dibanding kombinasi acak biasa. Padahal, peluang munculnya **satu kombinasi 5 kartu spesifik mana pun persis sama**.
2. **Sesat Pikir Penjudi (*Gambler's Fallacy*):** Jika sepasang dadu adil keluar jumlah 7 tiga kali berturut-turut (atau koin adil keluar Gambar 5 kali berturut-turut), banyak orang mengira lemparan berikutnya lebih mungkin keluar hasil lain agar seimbang. Faktanya, dadu dan koin tidak punya ingatan: peluang lemparan berikutnya tetap persis sama.
3. **Masalah *Monty Hall*:** Pada kuis 3 pintu (1 mobil, 2 kambing), kamu memilih 1 pintu. Pembawa acara yang tahu isi pintu lalu membuka 1 pintu lain yang berisi kambing. Intuisi mengira peluang dua pintu tersisa adalah 50:50. Faktanya, **pindah pintu menaikkan peluang menangmu dari $\frac{1}{3}$ menjadi $\frac{2}{3}$**, karena peluang pilihan awalmu salah adalah $\frac{2}{3}$ dan seluruh peluang itu kini terkumpul pada satu pintu yang tersisa.
   * **Latihan Interaktif:** Uji langsung simulasi ratusan percobaan ini di **Lab 4 (Monty Hall)** pada aplikasi web agar kamu melihat hasilnya secara nyata.

#### Kemungkinan (*Possibility*) $\neq$ Probabilitas

Sesuatu yang secara logis *mungkin* terjadi belum tentu punya peluang besar. Rumah kejatuhan meteor besok memang tidak mustahil secara logika, tetapi probabilitasnya nyaris nol sehingga tidak layak memengaruhi keputusan sehari-hari.

#### Dua Sumber Angka Probabilitas

* **Probabilitas *A Priori*:** Dihitung dari simetri fisik sebelum percobaan (contoh: koin adil punya 2 sisi sama $\to P(\text{Angka}) = 0{,}5$; dadu adil 6 sisi $\to P(6) = \frac{1}{6}$).
* **Probabilitas Empiris / Statistik:** Diukur dari frekuensi kejadian nyata lewat pengamatan berulang (contoh: koin yang bengkok tidak lagi simetris, sehingga peluangnya harus dicari dengan melemparnya berkali-kali).

Keduanya tunduk pada 4 aturan hitung yang persis sama.

### 6. Empat Aturan Dasar Probabilitas

Nilai probabilitas selalu berada di antara $0$ (mustahil, $0\%$) hingga $1$ (pasti, $100\%$).

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Empat aturan di bawah ini dibuat berdasarkan logika sederhana terhadap total peluang sebesar 1 (100%). Negasi mengurangi bagian yang tidak diinginkan dari 1. Syarat "DAN" memperketat kejadian sehingga peluangnya mengecil (dikalikan), sedangkan pilihan "ATAU" melonggarkan kejadian sehingga peluangnya membesar (dijumlahkan, lalu dikurangi irisan agar tidak terhitung dua kali).

1. **Aturan Negasi (TIDAK):**
   $$P(\neg H) = 1 - P(H)$$
   *Contoh:* Jika peluang hujan besok $0{,}35$ ($35\%$), maka peluang tidak hujan adalah $1 - 0{,}35 = 0{,}65$ ($65\%$).

2. **Aturan Konjungsi (DAN):**
   * **Kejadian Independen (saling bebas):**
     $$P(H_1 \land H_2) = P(H_1) \times P(H_2)$$
   * **Kejadian Dependen (saling memengaruhi):**
     $$P(H_1 \land H_2) = P(H_1) \times P(H_2 \mid H_1)$$
     *(Catatan: $P(H_2 \mid H_1)$ dibaca "peluang $H_2$ terjadi dengan syarat $H_1$ sudah terjadi".)*
   * *Contoh Dependen:* Jika peluang seorang pelari menempuh 1 mil di bawah 5 menit adalah $0{,}5$, peluang ia melakukannya dua kali berturut-turut lebih kecil dari $0{,}5 \times 0{,}5 = 0{,}25$, karena kelelahan dari mil pertama menurunkan peluang keberhasilan di mil kedua.

3. **Aturan Disjungsi (ATAU):**
   * **Saling lepas (tidak mungkin terjadi bersamaan):**
     $$P(H_1 \lor H_2) = P(H_1) + P(H_2)$$
     *Contoh:* Muncul angka 1 atau angka 6 pada 1 lemparan dadu $= \frac{1}{6} + \frac{1}{6} = \frac{2}{6} = \frac{1}{3}$.
   * **Umum (bisa terjadi bersamaan — kurangi irisan agar tidak dihitung ganda):**
     $$P(H_1 \lor H_2) = P(H_1) + P(H_2) - P(H_1 \land H_2)$$
     *Contoh kartu:* Peluang mengambil kartu **angka 6 ATAU kartu keriting** dari dek 52 kartu:
     $$P(6 \lor \text{Keriting}) = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13} \approx 30{,}77\%$$
     *(Kita kurangi $\frac{1}{52}$ karena kartu **6 Keriting** sudah terhitung di kelompok angka 6 dan di kelompok keriting.)*

4. **Aturan Seri ("Minimal 1 Kali Terjadi"):**
   Lebih mudah menghitung peluang gagal terus-menerus, lalu mengurangkannya dari $1$:
   $$P(\text{minimal 1 kali}) = 1 - P(\text{tidak pernah terjadi di seluruh seri})$$
   * *Contoh dadu:* Berapa peluang muncul **minimal satu angka 6** dalam 2 lemparan dadu adil?
     * Salah kaprah: menjumlahkan $\frac{1}{6} + \frac{1}{6} = \frac{2}{6} = 33{,}33\%$ (keliru karena menghitung ganda kejadian keluar 6 di kedua lemparan).
     * Langkah benar: peluang gagal keluar 6 di 1 lemparan $= \frac{5}{6}$. Peluang gagal di kedua lemparan $= \frac{5}{6} \times \frac{5}{6} = \frac{25}{36}$. Maka:
       $$P(\text{minimal 1 angka enam}) = 1 - \frac{25}{36} = \frac{11}{36} \approx \mathbf{30{,}56\%}$$
   * *Contoh kombinasi dua alat pengaman:* Jika dua metode kontrasepsi independen masing-masing punya peluang gagal $0{,}1$ ($10\%$), peluang keduanya gagal bersamaan adalah $0{,}1 \times 0{,}1 = 0{,}01$ ($1\%$). Artinya, peluang keberhasilan gabungannya naik menjadi $1 - 0{,}01 = \mathbf{0{,}99}$ ($99\%$).
   * **Latihan Interaktif:** Coba simulasi jumlah percobaan seri ini di **Lab 5 (EV & Seri)** pada aplikasi web.

### 7. Teorema Bayes dengan Tabel 10.000 Orang

Teorema Bayes adalah cara menghitung peluang baru setelah kita menerima bukti tambahan.

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Saat hasil tes medis berbunyi "POSITIF" dari alat bersensitivitas 90%, banyak orang langsung mengira peluang mereka sakit adalah 90%. Kesalahan ini disebut *Base-Rate Fallacy* (mengabaikan tingkat kejadian dasar). Jika penyakit itu langka, jumlah orang sehat yang terkena alarm palsu bisa jauh lebih banyak daripada jumlah orang yang benar-benar sakit.

#### Langkah Mudah: Tabel Frekuensi 10.000 Orang

Misalkan ada skrining massal terhadap **10.000 orang** dengan tiga data berikut:
* **Tingkat kejadian dasar (*Base Rate*):** Penyakit langka, hanya menyerang **$1\%$ populasi**.
* **Sensitivitas tes (*True Positive Rate*):** Jika benar-benar sakit, tes memberi hasil Positif sebesar **$90\%$**.
* **Tingkat alarm palsu (*False Positive Rate*):** Jika sebenarnya sehat, tes keliru memberi hasil Positif sebesar **$5\%$** (spesifisitas $95\%$).

Kita pecah 10.000 orang tersebut ke dalam tabel nyata:

| Kelompok Populasi | Jumlah Orang | Hasil Tes **POSITIF** | Hasil Tes **NEGATIF** |
| :--- | :--- | :--- | :--- |
| **Benar-benar Sakit ($1\%$)** | $100$ orang | **$90$ orang** (*True Positive*, $90\% \times 100$) | $10$ orang (*False Negative*) |
| **Sebenarnya Sehat ($99\%$)** | $9.900$ orang | **$495$ orang** (*False Positive*, $5\% \times 9.900$) | $9.405$ orang (*True Negative*) |
| **Total** | **$10.000$ orang** | **$585$ orang** | $9.415$ orang |

Sekarang jawab: **Jika hasil tesmu POSITIF, berapa persen peluang kamu benar-benar sakit?**

Lihat kolom **Hasil Tes POSITIF**. Total ada **$585$ orang** yang mendapat hasil Positif, tetapi hanya **$90$ orang** yang benar-benar sakit (sisanya $495$ orang adalah orang sehat yang terkena alarm palsu):

$$P(\text{Sakit} \mid \text{Positif}) = \frac{90}{585} \approx \mathbf{15{,}38\%}$$

Jadi, meskipun sensitivitas tes $90\%$ dan spesifisitasnya $95\%$, peluang seseorang benar-benar sakit baru **$15{,}38\%$**, sedangkan **$84{,}62\%$** adalah alarm palsu.

#### Bentuk Rumus Formal Teorema Bayes

Tabel 10.000 orang di atas setara dengan rumus formal berikut:

$$P(H \mid E) = \frac{P(H) \times P(E \mid H)}{P(H) \times P(E \mid H) + P(\neg H) \times P(E \mid \neg H)}$$

Arti tiap simbol:
* $P(H \mid E)$: **Probabilitas Posterior** — peluang hipotesis $H$ benar setelah bukti $E$ muncul.
* $P(H)$: **Probabilitas Prior (*Base Rate*)** — peluang awal sebelum ada bukti ($0{,}01$).
* $P(E \mid H)$: **Likelihood** — peluang bukti $E$ muncul jika $H$ benar ($0{,}90$).
* $P(\neg H) \times P(E \mid \neg H)$: **Jalur Alarm Palsu** — peluang $H$ salah ($0{,}99$) dikali peluang bukti muncul secara keliru ($0{,}05$).

Substitusi angka:

$$P(\text{Sakit} \mid \text{Positif}) = \frac{0{,}01 \times 0{,}90}{(0{,}01 \times 0{,}90) + (0{,}99 \times 0{,}05)} = \frac{0{,}009}{0{,}009 + 0{,}0495} = \frac{0{,}009}{0{,}0585} \approx \mathbf{15{,}38\%}$$

* **Latihan Interaktif:** Coba geser nilai *base rate*, sensitivitas, dan tingkat alarm palsu di **Lab 3 (Bayes)** pada aplikasi web untuk melihat perubahan angka secara langsung.

### 8. Pengambilan Keputusan Rasional: *Expected Value* dan Nilai Menyeluruh

> **Asumsi Dasar (Mengapa Dipakai & Untuk Apa)**
> Mengetahui peluang saja belum cukup untuk mengambil keputusan. Kita harus menggabungkan peluang dengan besar untung atau ruginya. *Expected Value* (Nilai Harapan) menghitung rata-rata hasil jangka panjang jika keputusan yang sama diulang terus-menerus.

#### A. *Expected Financial Value* (Nilai Harapan Finansial)

Rumusnya adalah menjumlahkan hasil kali setiap peluang dengan **nilai bersih** (untung atau rugi bersih):

$$EV = \sum \Big(P(\text{hasil}_i) \times \text{Nilai Bersih}_i\Big)$$

* $EV > 0$: Menguntungkan secara finansial dalam jangka panjang.
* $EV = 0$: Impas atau adil.
* $EV < 0$: Merugikan secara finansial dalam jangka panjang.

**Contoh Undian Berbayar:**
Harga kupon **Rp20.000**. Peluang menang **$10\%$** dengan hadiah **Rp150.000** (untung bersih $\text{Rp}150.000 - \text{Rp}20.000 = +\text{Rp}130.000$). Peluang kalah **$90\%$** (rugi bersih $-\text{Rp}20.000$).

$$EV = (0{,}10 \times 130.000) + (0{,}90 \times (-20.000)) = 13.000 - 18.000 = -\mathbf{\text{Rp}5.000}$$

Artinya, secara rata-rata jangka panjang, setiap pembelian 1 kupon menghasilkan kerugian sebesar **Rp5.000**.
* **Latihan Interaktif:** Uji berbagai skenario untung-rugi di **Lab 5 (EV & Seri)** pada aplikasi web.

#### B. *Expected Overall Value* dan Utilitas Marjinal Menurun

Keputusan dengan $EV > 0$ secara uang **tidak selalu** rasional diambil karena dua alasan:

1. **Utilitas Marjinal Menurun (*Diminishing Marginal Utility*):** Manfaat tambahan uang tidak selalu sama besar. Seperti makan makanan kesukaan: porsi pertama saat lapar sangat memuaskan, tetapi porsi kesepuluh nyaris tidak menambah kepuasan. Tambahan Rp1 juta sangat membantu orang yang kesulitan biaya hidup, tetapi hampir tidak terasa bagi miliarder.
2. **Risiko Kehancuran dan Nilai Non-Finansial:** Jika suatu taruhan menguntungkan secara rata-rata ($EV > 0$) tetapi syarat modalnya menghabiskan seluruh tabungan hidupmu, menolak taruhan itu tetap rasional. Keputusan menyeluruh (*Expected Overall Value*) juga perlu memperhitungkan dampak kesehatan, waktu, dan akibat bagi pihak lain.

<details>
<summary>Pendalaman (Opsional — Boleh Dilewati untuk Fokus Ujian)</summary>

Dalam *Think Again III*, terdapat dua ilustrasi lanjutan untuk *Expected Overall Value*:
* **Taruhan minimum \$100.000:** Sekalipun sebuah permainan menawarkan $EV$ positif, syarat taruhan minimum sebesar \$100.000 dapat menghancurkan stabilitas keuangan seseorang jika ia kalah satu kali saja. Karena kerugian kehancuran jauh lebih berat daripada manfaat kemenangannya, menolak taruhan tersebut tetap rasional.
* ***The Sausage Argument*:** Konsep nilai harapan menyeluruh juga dapat dipakai untuk menimbang keputusan etis (seperti konsumsi daging olahan dan dampaknya pada kesejahteraan hewan), bahkan ketika angka probabilitas persisnya tidak dapat diukur secara eksak.

</details>

## Ringkasan Wajib Ingat

1. Pada soal silogisme, lawan ***Belief Bias*** (tertipu kalimat yang benar di dunia nyata) dan ***Atmosphere Effect*** (tertipu kata depan premis).
2. Untuk ritme SKD 110 soal/100 menit, gunakan **6 Aturan** sebagai penyaring tercepat, **Diagram Venn** saat ragu pada soal *"Sebagian"*, dan **Strategi 2 Tahap** (Boolean ketat dulu, baru kandidat *existential import* jika opsi ketat tidak tersedia).
3. Selalu kenali apakah soal meminta **Mode Deduktif** (pasti 100%, tanpa asumsi luar) atau **Mode Induktif** (dukungan data terkuat).
4. Kuasai 4 aturan probabilitas: Negasi ($1-P$), DAN (kali), ATAU (tambah lalu kurangi irisan), dan Seri ($1 - P(\text{gagal terus})$).
5. Gunakan **Tabel 10.000 Orang** pada Teorema Bayes agar tidak melupakan *base rate* dan alarm palsu.
6. Hitung **$EV$** untuk menilai untung-rugi jangka panjang, lalu koreksi dengan batas risiko bangkrut dan utilitas marjinal menurun. Praktikkan langsung di **Lab 3 (Bayes)**, **Lab 4 (Monty Hall)**, dan **Lab 5 (EV & Seri)** pada aplikasi web.

<details>
<summary>Referensi & Lampiran Sumber Modul</summary>

* Transkrip Probabilitas & Pengambilan Keputusan *Think Again III*: `[TA3-20]` s.d. `[TA3-29]`, [Coursera *Think Again III*](https://www.coursera.org/learn/inductive-reasoning).
* Regulasi resmi SKD CPNS 2026: [KepmenPANRB No. 674 Tahun 2026](https://casn.pertanian.go.id/berkas/01a217a8-9b51-7758-9154-2bc118959bc9/2026kepmenpanrb674.pdf) dan [Ringkasan CNBC Indonesia](https://www.cnbcindonesia.com/news/20261127153302-4-789120/batas-nilai-lolos-skd-cpns-2026-resmi-terbit-ini-bocoran-materinya).
* Probabilitas & Induksi: [Internet Encyclopedia of Philosophy — Probability and Induction](https://iep.utm.edu/probability-and-induction/).
* Literatur Psikologi Kognitif Penalaran Silogistik:
  * [Evans, Barston, & Pollard (1983) — Belief Bias](https://www.semanticscholar.org/paper/On-the-conflict-between-logic-and-belief-in-Evans-Barston/11082e09e0b4bd3bb7e03f25cd09b997dc8bf02a).
  * [Woodworth & Sells (1935) — Atmosphere Effect](https://www.researchgate.net/publication/232590856_An_atmosphere_effect_in_formal_syllogistic_reasoning).
  * [Begg & Denny (1969) — Atmosphere & Conversion](https://www.researchgate.net/publication/232574271_Empirical_reconciliation_of_atmosphere_and_conversion_interpretations_of_syllogistic_reasoning_errors).
  * [Khemlani & Johnson-Laird (2012) — Meta-Analysis of Syllogistic Reasoning](https://modeltheory.org/papers/ssk/ssk2012syllogisms-meta-analysis.pdf).

</details>

---

# Glosarium Logika dan Penalaran TIU CPNS 2026

Glosarium ini berisi 28 istilah inti yang dipakai di seluruh Modul 1 sampai Modul 7. Setiap definisi ditulis dalam bahasa Indonesia baku dan literal agar mudah dipahami pemula tanpa latar belakang filsafat atau matematika.

## 1. Dasar Logika dan Struktur Argumen

1. **Premis**
   Pernyataan yang diberikan di soal sebagai bahan dasar atau alasan untuk menarik kesimpulan. Dalam soal silogisme deduktif, premis selalu dianggap benar apa adanya.

2. **Kesimpulan**
   Pernyataan akhir yang ditarik dari gabungan premis. Kesimpulan yang tepat tidak boleh menambahkan informasi baru yang tidak ada di premis.

3. **Valid**
   Status argumen deduktif yang strukturnya benar: jika semua premisnya diandaikan benar, maka kesimpulannya mustahil salah. Validitas hanya menilai struktur logika, bukan kebenaran fakta di dunia nyata.

4. **Sound (Sahih dan Benar)**
   Status argumen deduktif yang memenuhi dua syarat sekaligus: strukturnya **valid** dan seluruh premisnya memang **benar secara fakta** di dunia nyata.

5. **Syarat Cukup vs. Syarat Perlu**
   Pada kalimat *"Jika $P$, maka $Q$"*, $P$ adalah **syarat cukup** (kehadiran $P$ sudah cukup memastikan $Q$ terjadi), sedangkan $Q$ adalah **syarat perlu** (tanpa $Q$, $P$ mustahil terjadi).

6. **Kontra-Contoh (*Counterexample*)**
   Satu skenario nyata atau khayalan yang membuat semua premis tetap benar, tetapi membuat kesimpulan menjadi salah. Jika kamu berhasil menemukan satu kontra-contoh saja, argumen deduktif tersebut terbukti tidak valid.

7. **Hukum De Morgan**
   Aturan untuk memindahkan tanda negasi (*tidak*) ke dalam pernyataan *"DAN"* atau *"ATAU"*. Ingkaran dari *"$P$ dan $Q$"* adalah *"bukan $P$ atau bukan $Q$"*, sedangkan ingkaran dari *"$P$ atau $Q$"* adalah *"bukan $P$ dan bukan $Q$"*.

8. **Vacuous Truth (Kebenaran Kosong)**
   Keadaan ketika pernyataan *"Semua $S$ adalah $P$"* tetap dianggap benar secara logika modern meskipun himpunan $S$ tidak memiliki satu pun anggota. Hal ini terjadi karena tidak ada satu pun anggota $S$ yang bisa menyangkal pernyataan tersebut.

## 2. Silogisme dan Aturan Inferensi

9. **Kuantor**
   Kata penunjuk jumlah anggota suatu kelompok dalam kalimat logika. Contoh kuantor universal adalah *"semua"* dan *"tidak ada"*, sedangkan kuantor partikular adalah *"sebagian"*, *"ada"*, dan *"beberapa"* (bermakna minimal satu).

10. **Distribusi Term**
    Status sebuah istilah (*term*) ketika kalimat membahas **seluruh** anggota kelompok tersebut, bukan hanya sebagian. Memeriksa distribusi penting untuk memastikan sambungan antarpremis sah.

11. **Konversi**
    Aturan menukar posisi subjek dan predikat pada sebuah kalimat. Konversi hanya sah dan mempertahankan makna asli untuk kalimat Tipe E (*"Tidak ada $S$ yang $P$"*) dan Tipe I (*"Sebagian $S$ adalah $P$"*).

12. **Obversi**
    Aturan mengubah sifat positif menjadi negatif (atau sebaliknya) sekaligus mengganti predikatnya dengan lawan komplemennya. Contoh: *"Semua $S$ adalah $P$"* setara dengan *"Tidak ada $S$ yang bukan $P$"*.

13. **Kontraposisi**
    Aturan membalik urutan sekaligus menegasikan kedua bagian kalimat. Pada kalimat bersyarat, *"Jika $P$ maka $Q$"* selalu setara dengan *"Jika bukan $Q$ maka bukan $P$"*; pada kategori, *"Semua $S$ adalah $P$"* setara dengan *"Semua bukan $P$ adalah bukan $S$"*.

14. **Existential Import (Implikasi Eksistensial)**
    Asumsi dalam logika tradisional bahwa setiap kelompok yang disebut pada kalimat *"Semua $S$ adalah $P$"* pasti memiliki minimal satu anggota nyata. Logika modern (Boolean ketat) tidak memakai asumsi ini.

15. **Undistributed Middle (Term Tengah Tidak Terdistribusi)**
    Kesalahan silogisme ketika kata penghubung (term tengah) tidak pernah dibahas secara menyeluruh di premis pertama maupun premis kedua. Akibatnya, dua kelompok lain tidak pasti saling terhubung.

16. **Entimem**
    Argumen yang sengaja menghilangkan satu premis atau kesimpulan karena dianggap sudah dipahami pendengar. Di soal silogisme TIU, kamu dilarang mengisi sendiri premis yang hilang dari pengetahuan luar.

17. **Sorites**
    Rangkaian silogisme berantai yang terdiri atas tiga premis atau lebih. Untuk menyelesaikannya, urutkan sambungan kategori secara runut dan cek distribusi setiap term penghubungnya.

## 3. Penalaran Induktif dan Kausalitas

18. **Induksi (Penalaran Induktif)**
    Cara menarik kesimpulan umum, pola, atau prediksi dari data dan pengamatan yang terbatas. Berbeda dari deduksi, hasil induksi diukur dari tingkat kekuatannya (kuat atau lemah), bukan kepastian mutlak 100%.

19. **Defeasible (Dapat Gugur oleh Data Baru)**
    Sifat kesimpulan induktif yang dapat melemah atau berubah apabila muncul bukti baru yang relevan. Kesimpulan yang kuat hari ini tetap terbuka untuk dikoreksi besok.

20. **IBE (*Inference to the Best Explanation*)**
    Cara menalar dengan membandingkan beberapa dugaan untuk memilih satu penjelasan yang paling mampu menjelaskan seluruh fakta, paling konsisten dengan fakta lain, dan paling sedikit memakai asumsi tambahan.

21. **Korelasi vs. Kausalitas**
    **Korelasi** berarti dua kejadian sering muncul atau berubah bersamaan di data, sedangkan **kausalitas** berarti satu kejadian benar-benar menyebabkan kejadian lainnya. Dua hal yang berkorelasi belum tentu saling menyebabkan karena bisa saja digerakkan faktor ketiga atau kebetulan semata.

## 4. Bias Kognitif, Probabilitas, dan Pengambilan Keputusan

22. **Belief Bias (Bias Keyakinan)**
    Kecenderungan menilai sah atau tidaknya argumen berdasarkan apakah kesimpulannya terdengar benar di dunia nyata, bukan berdasarkan struktur logikanya. Bias ini sering membuat peserta meloloskan silogisme yang cacat.

23. **Atmosphere Effect (Efek Atmosfer Kuantor)**
    Kecenderungan memilih opsi jawaban hanya karena kata depannya (seperti *"Sebagian"* atau *"Tidak"*) mirip dengan kata depan di premis. Bias ini sering menjebak saat waktu ujian hampir habis.

24. **Base Rate (Tingkat Kejadian Dasar)**
    Persentase seberapa sering suatu kejadian atau kondisi memang terjadi di seluruh populasi sebelum ada bukti atau hasil tes baru. Mengabaikan *base rate* membuat perkiraan peluang meleset jauh.

25. **Sensitivitas (*True Positive Rate*)**
    Persentase ketepatan alat uji dalam memberikan hasil **Positif** pada orang atau kasus yang memang benar-benar mengalami kondisi tersebut.

26. **False Positive (Positif Palsu / Alarm Palsu)**
    Kesalahan alat uji ketika memberikan hasil **Positif** pada orang atau kasus yang sebenarnya tidak mengalami kondisi tersebut.

27. **Expected Value (Nilai Harapan)**
    Rata-rata nilai keuntungan atau kerugian jangka panjang dari suatu keputusan, dihitung dengan menjumlahkan hasil kali tiap peluang dan nilai bersihnya.

28. **Utilitas Marjinal Menurun (*Diminishing Marginal Utility*)**
    Prinsip bahwa tambahan manfaat nyata dari setiap tambahan uang atau barang akan semakin mengecil ketika jumlah yang sudah dimiliki semakin banyak. Prinsip ini menjelaskan mengapa keputusan rasional tidak hanya melihat nilai uang rata-rata.
