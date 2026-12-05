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
