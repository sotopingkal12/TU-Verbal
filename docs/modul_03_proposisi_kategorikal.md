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
