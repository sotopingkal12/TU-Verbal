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