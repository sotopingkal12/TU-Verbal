# Modul 1B: Penalaran Induktif Bagian 2 — Argumen dari Analogi, Penalaran Kausal, Uji Syarat Perlu/Cukup, dan Sesat Pikir Kausal

Pada **Modul 1A**, kita telah membedah tiga rumpun pertama Penalaran Induktif: generalisasi dari sampel, penerapan generalisasi di bawah **Prinsip Total Informasi**, dan **inferensi penjelasan terbaik** (*Inference to the Best Explanation* atau IBE). Namun, seperti yang kita tinggalkan di penutup Modul 1A, data proporsi populasi dan penjelasan atas anomali saja belum cukup ketika pengambil keputusan harus menjawab dua pertanyaan yang lebih menuntut: bolehkah kita memindahkan keberhasilan kebijakan dari satu wilayah ke wilayah lain yang serupa, dan bagaimana kita membuktikan bahwa satu faktor benar-benar merupakan **penyebab**—bukan sekadar **korelasi kebetulan** atau **variabel perancu**?

Modul 1B ini menuntaskan dua rumpun terakhir Penalaran Induktif dalam peta kuliah *Think Again III* dari Duke University: **argumen dari analogi** dan **penalaran kausal** (meliputi pembedaan **syarat perlu** dan **syarat cukup**, empat uji kausal beserta kondisi kompleks, metode variasi beriringan untuk korelasi berderajat, empat kriteria kausalitas Bradley H. Dowden, metode manipulasi eksperimental, serta sesat pikir kausal). Setelah menuntaskan modul ini, Anda akan memiliki penguasaan penuh atas seluruh wilayah **asumsi dunia terbuka** dalam Tes Intelegensia Umum (TIU) Calon Pegawai Negeri Sipil (CPNS) 2026 sebelum menyeberang ke **asumsi dunia tertutup** pada Modul 2A.

## 1. Kasus Dunia Nyata: Babak Penentuan di Dinas Kesehatan Kabupaten

Mari kita tutup penyelidikan lapangan **Dinas Kesehatan kabupaten** di Kecamatan Timur dengan dua keputusan besar yang kini menuntut alat analisis Modul 1B.

Pertama, **dilema transfer kebijakan berbasis analogi**. Sambil menunggu audit kualitas udara tuntas, Dinas Perhubungan mengusulkan langkah cepat: meniru kebijakan Kabupaten Barat yang tahun lalu berhasil menurunkan angka keluhan pernapasan warga sebesar 30% setelah melarang truk diesel berat melintas di jalan utama pada jam sibuk pagi dan sore. Usulan itu tampak menjanjikan, tetapi kepala bidang pencegahan penyakit mengajukan pertanyaan kritis: apakah Kecamatan Timur sungguh serupa dengan Kabupaten Barat dalam aspek-aspek yang menentukan keberhasilan kebijakan tersebut—seperti komposisi armada truk, lebar jalur alternatif, dan porsi kontribusi emisi kendaraan terhadap polusi udara—atau justru ada perbedaan mendasar (*disanalogy*) karena di Kecamatan Timur sumber utama polusinya adalah pembakaran lahan kering dan cerobong industri tetap?

Kedua, **dilema pembuktian hubungan sebab-akibat**. Di meja yang sama, dua laporan baru diletakkan berdampingan. Laporan pertama adalah grafik enam bulanan yang memperlihatkan **korelasi positif** kuat antara kadar partikulat debu halus di sekitar pabrik semen dan jumlah kunjungan pasien gangguan pernapasan di puskesmas Kecamatan Timur. Laporan kedua justru memicu perdebatan konyol: seorang staf operasional mencatat bahwa dua hari setelah puskesmas mengganti jadwal antrean loket pendaftaran menjadi sistem sesi pagi-siang, jumlah kunjungan pasien harian sempat turun 20%, lalu ia langsung menyimpulkan bahwa perubahan jadwal loket itulah penyebab menurunnya kasus penyakit pernapasan warga.

Kedua persoalan tersebut mencerminkan persis apa yang diuji dalam soal Penalaran Induktif tingkat lanjut di ujian *Computer Assisted Test* Badan Kepegawaian Negara (CAT BKN): bagaimana menilai bobot kemiripan dan perbedaan relevan dalam sebuah **analogi**, serta bagaimana memisahkan **penyebab sejati** dari sekadar korelasi, urutan waktu kebetulan, atau sebab-akibat yang terbalik.

## 2. Aktivasi & Pembongkaran Empat Miskonsepsi Populer

Agar prinsip analitis pada bagian berikutnya dapat mengendap bersih, kita perlu membongkar empat miskonsepsi yang kerap menjebak pemelajar dewasa ketika menghadapi argumen analogi dan klaim kausal.

Pertama, **miskonsepsi bahwa analogi hanyalah majas sastra yang tidak sah dipakai dalam penalaran serius**. Dalam kuliah *Think Again III* (Kuliah 10), dijelaskan mengapa prasangka ini muncul: dalam puisi, penyair memang memakai analogi secara sengaja kabur—misalnya *"matanya bagaikan zamrud"*—tanpa merinci apakah kemiripannya terletak pada warna hijau, kilau cahaya, atau nilainya yang berharga. Kekaburan semacam itu bagus untuk sastra, tetapi lemah untuk argumen. Namun, menyimpulkan bahwa semua analogi tidak sah adalah keliru besar. Dalam praktik kebijakan publik (misalnya perencana kota Phoenix, Arizona, yang mengadopsi desain sistem transportasi publik Houston, Texas, karena kemiripan populasi, luas wilayah, dan iklim panas), dalam sistem hukum *common law* melalui preseden pengadilan (memperluas larangan segregasi dari sekolah menengah ke perguruan tinggi dan sekolah kedokteran sambil tetap memberi ruang membedakan preseden ketika kasusnya berlainan), hingga dalam sains keras (ilmuwan menyimpulkan inti bumi kaya besi lewat analogi komposisi meteorit yang terbentuk bersama tata surya), **argumen dari analogi** merupakan tulang punggung penalaran induktif.

Kedua, **miskonsepsi yang mencampuradukkan syarat perlu dan syarat cukup**. Banyak orang dewasa menganggap kalimat *"Jika* $F$*,* $G$*"* berarti $F$ sekaligus wajib ada agar $G$ terjadi. Padahal, kuliah Duke University (Kuliah 11) membedakan keduanya secara tajam: menjadi paus adalah **syarat cukup** (*sufficient condition*) untuk menjadi mamalia—karena setiap paus pasti mamalia—tetapi sama sekali bukan **syarat perlu** (*necessary condition*) untuk menjadi mamalia, sebab berang-berang laut atau kucing tetap mamalia tanpa harus menjadi paus. Sebaliknya, menjadi paus adalah **syarat perlu** untuk menjadi paus sperma (tanpa menjadi paus, mustahil menjadi paus sperma), tetapi bukan **syarat cukup**, sebab banyak paus lain yang bukan paus sperma. Kegagalan memisahkan kedua konsep ini membuat seseorang keliru menarik kesimpulan kausal maupun keliru mengevaluasi bukti penyangkal.

Ketiga, **miskonsepsi bahwa korelasi kuat otomatis membuktikan hubungan sebab-akibat**. Dua variabel yang bergerak naik atau turun bersamaan—seperti kebiasaan memiliki gigi kuning dan risiko kanker paru-paru, atau ukuran sepatu anak sekolah dasar dan kerapian tulisan tangannya—sama sekali tidak berarti variabel pertama menyebabkan variabel kedua. Sebagaimana dipetakan Dowden (*Logical Reasoning*, Bab 14.4) ke dalam tiga kelompok penjelasan korelasi yang kemudian dipecah lebih rinci oleh Duke University (Kuliah 17) menjadi empat kemungkinan kausal, korelasi bersifat simetris dan selalu membuka **hipotesis tandingan** lain yang wajib disaring terlebih dahulu.

Keempat, **miskonsepsi bahwa peristiwa yang terjadi lebih dulu otomatis merupakan penyebab peristiwa sesudahnya**. Urutan waktu ($A$ mendahului $B$) memang merupakan syarat dasar dalam hubungan kausal, tetapi sama sekali bukan bukti cukup bahwa $A$ menyebabkan $B$. Dalam ilustrasi Kuliah 18 Duke University, seorang anak kecil menangis karena mengira aksinya menekan tombol lift telah menyebabkan alarm kebakaran hotel berbunyi tepat sesudahnya. Di ruang rapat kerja maupun soal TIU CPNS, orang dewasa sering mengulangi kekeliruan identik—seperti staf puskesmas yang menyangka pergantian jadwal loket menurunkan angka penyakit, atau manajer yang menyangka pengecatan dinding biru muda menurunkan kesalahan input data dua hari kemudian. Dengan keempat miskonsepsi tersebut dibersihkan, mari kita bangun perangkat analisis formalnya secara berurutan, dimulai dari argumen dari analogi.

## 3. Pilar Pertama: Argumen dari Analogi (*Arguments from Analogy*)

### 3.1. Struktur Formal & Enam Standar Kekuatan Analogi

Secara mendasar, **argumen dari analogi** memindahkan suatu sifat yang sudah diketahui ada pada satu atau beberapa objek pembanding menuju objek target berdasarkan kemiripan sifat-sifat lain di antara keduanya. Dalam kuliah *Think Again III* (Kuliah 10), struktur bakunya dirumuskan melalui contoh autentikasi lukisan tua yang diduga karya pelukis impresionis Paul Cézanne (yang sering tidak menandatangani lukisannya):

1. Objek target $A$ (lukisan yang ditemukan di loteng) memiliki sifat-sifat $P, Q,$ dan $R$ (gaya sapuan kuas, pola palet warna, bentuk geometris, dan tema gunung di dekat tempat tinggal Cézanne).

2. Objek-objek pembanding $B, C,$ dan $D$ (lukisan-lukisan lain yang sudah pasti asli) juga memiliki sifat-sifat $P, Q,$ dan $R$.

3. Objek-objek pembanding $B, C,$ dan $D$ memiliki sifat target $X$ (dilukis oleh Cézanne).

4. Oleh karena itu, objek target $A$ berpeluang besar juga memiliki sifat $X$.

Karena kesimpulannya bersifat **memperluas isi informasi (*ampliative*)** melampaui premis, argumen analogi tidak memiliki **validitas deduktif** dan bersifat **dapat digugurkan bukti baru (*defeasible*)**—cukup membalik lukisan itu dan menemukan tanda tangan pelukis lain di bagian belakang untuk langsung menggugurkan argumennya. Namun, sebelum bukti penggugur muncul, bagaimana kita mengukur **kekuatan induktif** sebuah argumen analogi? Kuliah 10 Duke University merumuskan **enam standar evaluasi baku**:

1. **Kebenaran dan justifikasi premis**: Seluruh klaim kemiripan ($P, Q, R$) dan kepemilikan sifat $X$ pada objek pembanding harus benar dan terverifikasi agar argumen tersebut tidak hanya kuat secara struktur, melainkan sungguh-sungguh menjadi **argumen induktif yang meyakinkan** (*cogent*).

2. **Bobot dan relevansi kemiripan (*more important analogies*)**: Inilah standar paling menentukan di soal TIU CPNS. Tidak semua kemiripan bernilai setara. Menyimpulkan lukisan itu karya Cézanne karena sama-sama berbentuk *persegi* adalah konyol sebab ribuan pelukis memakai kanvas persegi. Sebaliknya, kemiripan pada ciri khas yang relevan secara kausal—seperti teknik sapuan kuas dan komposisi cat yang khas Cézanne, atau kemiripan kepadatan lalu lintas dan lebar jalan dalam kebijakan transportasi—memperkuat argumen secara drastis.

3. **Jumlah kemiripan (*more analogies*)**: Karena dalam analogi kita sering belum mengetahui secara pasti sifat mana yang menjadi penentu tunggal, semakin banyak kemiripan relevan yang ditemukan (sapuan kuas, jenis cat, skema warna, bentuk geometris, sekaligus subjek lukisan), semakin besar peluang kita tepat mengenai faktor kuncinya.

4. **Sedikit dan kecilnya perbedaan relevan (*fewer and less important disanalogies*)**: Dua objek yang dibandingkan pasti memiliki perbedaan (jika identik 100%, keduanya adalah benda yang sama). Analogi menjadi kuat jika perbedaannya sedikit dan tidak menyentuh mekanisme kausal sifat $X$; sebaliknya, **satu saja perbedaan relevan (*relevant disanalogy*)**—misalnya Kabupaten Barat polusinya 80% berasal dari truk diesel, sedangkan Kecamatan Timur 70% berasal dari asap pembakaran lahan—langsung memperlemah analogi secara telak.

5. **Keragaman objek pembanding (*diversity among comparison objects*)**: Jika sifat $X$ tetap muncul secara konsisten pada lukisan-lukisan pembanding $B, C, D$ yang beragam periode dan temanya—atau jika suatu kebijakan tetap berhasil di berbagai kota dengan latar beragam—dukungan terhadap kesimpulan semakin kuat.

6. **Kehati-hatian kekuatan kesimpulan (*weaker/modest conclusion*)**: Selaras dengan hukum presisi pada Modul 1A, menyimpulkan bahwa *"lukisan ini berpeluang besar karya Cézanne sehingga layak diuji lebih lanjut"* membuat argumen jauh lebih kuat secara induktif daripada menyimpulkan *"pasti 100% karya Cézanne dan mustahil buatan orang lain"*.

### 3.2. Analogi vs. IBE dan Strategi Analogi Pembantahan

Menariknya, Kuliah 10 Duke University memperlihatkan bahwa **argumen dari analogi** dan **inferensi penjelasan terbaik (IBE)** sangat berdekatan sehingga satu argumen lapangan sering dapat direkonstruksi dengan kedua cara tersebut. Ambil contoh temuan arkeologi mengenai apakah manusia purba Neanderthal mempraktikkan kanibalisme: di sebuah gua dekat bekas perapian, ditemukan tulang rusa dengan guratan bekas pemotongan daging, sekaligus tulang manusia dengan guratan serupa di lokasi yang sama.

* Jika direkonstruksi sebagai **analogi**: tulang manusia dan tulang rusa sama-sama memiliki guratan tipe tertentu dan berada dekat perapian; tulang rusa dipotong untuk dimakan; oleh karena itu, tulang manusia berpeluang besar juga dipotong untuk dimakan. Keunggulannya, argumen analogi **tidak memaksa kita menentukan secara spesifik** guratan atau ciri mana yang paling menentukan.

* Jika direkonstruksi sebagai **IBE**: penjelasan terbaik mengapa tulang manusia memiliki guratan diagonal khas di dekat perapian adalah karena Neanderthal mengolah daging manusia dengan teknik pemotongan yang sama seperti daging rusa. Keunggulannya, cerita penjelasannya jauh lebih spesifik, tetapi konsekuensinya ia membawa lebih banyak komitmen faktual yang rentan dibantah.

Saat menghadapi teks yang dapat dibaca dengan dua cara, pedoman baku dari Kuliah 10 adalah **Prinsip Kemurahan Hati (*Principle of Charity*)**: pilih rekonstruksi yang membuat argumen tersebut tampil paling kuat dan paling adil sebelum Anda menilainya.

Selain untuk memprediksi kebijakan baru, dalam soal TIU CPNS (berpola Law School Admission Council \[LSAC\]), analogi juga sangat sering digunakan sebagai **analogi pembantahan (*refutation by analogy*)**. Polanya mudah dikenali: pihak lawan menuduh suatu usulan kebijakan sebagai *"terobosan radikal yang belum pernah ada"* atau *"melanggar prinsip"*, lalu penulis membantahnya dengan menunjuk praktik serupa yang sudah lama berjalan dan diterima publik—dengan demikian, jika praktik lama dapat diterima, tuduhan bahwa usulan baru itu radikal ikut runtuh (pola ini akan Anda uji langsung pada `IND-25` di Bagian 6.4).

### 3.3. Matriks Saringan Cepat Soal Analogi di Ruang Ujian CAT BKN

Untuk mempermudah penerapan enam standar kekuatan analogi di bawah tekanan waktu ujian, tabel berikut merangkum pola target jawaban dan pengecoh klasik yang paling sering muncul pada soal analogi CAT BKN:

| Target Pertanyaan Soal Analogi | Yang Wajib Dicari pada Opsi Jawaban | Pengecoh Klasik yang Wajib Dieliminasi | 
| ----- | ----- | ----- | 
| **Memperkuat Analogi** | Kemiripan tambahan yang **relevan secara kausal** terhadap hasil target $X$, atau keragaman kasus pembanding yang sukses. | Kemiripan dangkal/kebetulan (awal huruf nama kota, tahun berdiri, selera makan penduduk). | 
| **Memperlemah Analogi** | **Perbedaan relevan (*relevant disanalogy*)** yang memengaruhi mekanisme kerja hasil target $X$ antara kasus pembanding dan kasus target. | Perbedaan remeh yang tidak berkaitan dengan mekanisme keberhasilan kebijakan atau fenomena. | 
| **Metode Penalaran (Analogi Pembantahan)** | Deskripsi struktural bahwa penulis menolak tuduhan "radikal/mustahil" dengan menunjukkan kemiripan terhadap praktik yang sudah diterima. | Opsi yang mengarang alasan tambahan (manfaat ekonomi, moralitas, biaya) yang tidak dibahas penulis. | 

Setelah mampu memindahkan pelajaran antarwilayah secara kritis lewat analogi, langkah berikutnya jauh lebih mendasar: bagaimana kita menguji klaim bahwa suatu peristiwa $X$ benar-benar menjadi **penyebab** bagi peristiwa $Y$?

## 4. Pilar Kedua: Penalaran Kausal — Syarat Perlu, Syarat Cukup, & Kondisi Kompleks

### 4.1. Definisi Baku Syarat Cukup dan Syarat Perlu dalam Keadaan Normal

Dalam *Think Again III* (Kuliah 11), dijelaskan bahwa setiap klaim kausal tunggal (*"penekanan tombol ini menyalakan ponsel saya"*) selalu bertumpu pada hukum umum di baliknya (*"setiap kali tombol ini ditekan, ponsel menyala"*). Pembedaan syarat cukup dan syarat perlu berlaku luas di tiga ranah—**konseptual** (paus, mamalia, paus sperma), **kausal** (menggesek korek api), dan **moral/normatif** (melakukan kesalahan adalah syarat perlu untuk dihukum, tetapi bukan syarat cukup sebelum melalui pengadilan yang adil). Namun, khusus pada ranah kausal di dunia nyata, hukum umum tidak pernah berlaku secara absolut di segala kondisi ekstrem. Jika Anda menggesek korek api kering pada sisi kasar kotaknya, korek itu menyala; tetapi jika korek itu baru saja dicelupkan ke dalam cangkir kopi hingga basah, menggeseknya tidak akan menyalakan api. Sebaliknya, Anda juga tetap dapat menyalakan korek api tanpa menggeseknya pada kotak kasar—cukup dengan menyulutnya memakai korek lain yang sudah menyala.

Oleh karena itu, Kuliah 11 Duke University merumuskan definisi kausal yang ketat dengan menambahkan klausa pengaman **"dalam keadaan normal (*in normal circumstances*)"**:

* **Syarat Cukup (*Sufficient Condition*)**: $F$ adalah **syarat cukup** bagi $G$ apabila, *dalam keadaan normal*, setiap kali peristiwa $F$ terjadi, peristiwa $G$ juga terjadi (untuk sifat: setiap hal yang memiliki sifat $F$ juga memiliki sifat $G$). Sebagai pendekatan (*aproksimasi*) logika proposisional—dengan catatan bahwa simbol proposisional mengabaikan kuantor *"setiap kali"*—pola ini dapat dibayangkan sebagai *"jika* $F$*,* $G$*"* ($F \to G$).

* **Syarat Perlu (*Necessary Condition*)**: $F$ adalah **syarat perlu** bagi $G$ apabila, *dalam keadaan normal*, setiap kali peristiwa $F$ *tidak* terjadi, peristiwa $G$ juga *tidak* terjadi (untuk sifat: setiap hal yang tidak memiliki sifat $F$ juga tidak memiliki sifat $G$). Secara aproksimatif dapat dibayangkan sebagai *"jika tidak* $F$*, tidak* $G$*"* ($\neg F \to \neg G$).

Perhatikan pula **hubungan ekuivalensi kontrapositif** yang menjadi jembatan penting menuju logika analitis pada Modul 2A: menyatakan *"*$F$ *adalah syarat perlu bagi* $G$*"* ($\neg F \to \neg G$) secara logis ekuivalen dengan menyatakan *"*$G$ *adalah syarat cukup bagi* $F$*"* ($G \to F$). Artinya, jika suatu akibat $G$ benar-benar terjadi dalam keadaan normal, kita dapat menyimpulkan bahwa syarat perlunya ($F$) pasti hadir.

### 4.2. Asimetri Epistemologis: Empat Uji Kausal (Negatif Deduktif vs. Positif Induktif)

Bagaimana cara menguji di lapangan apakah suatu faktor kandidat $X$ benar-benar merupakan syarat cukup atau syarat perlu bagi akibat target $Y$? Kuliah 12–15 Duke University (yang berakar pada metode induktif John Stuart Mill) memetakan **empat uji kausal** yang memiliki asimetri logis sangat tajam: **uji negatif bersifat deduktif** (cukup satu contoh tandingan untuk menyingkirkan kandidat secara sah—dengan catatan penting bahwa kasus tandingan tersebut benar-benar terjadi dalam *keadaan normal* dan tidak melanggar **asumsi bantu** pengukuran), sedangkan **uji positif bersifat induktif** (memerlukan empat kriteria sekaligus dan tetap **dapat digugurkan bukti baru (*defeasible*)**).

Mari kita ikuti studi kasus klasik *The Banquet* (jamuan makan malam yang berujung keracunan mematikan) dari Kuliah 12–16 agar mekanisme keempat uji ini langsung terpatri:

* **Uji 1 — Uji Negatif Syarat Cukup (Deduktif, dengan syarat keadaan normal & premis akurat)**: $X$ **bukan** syarat cukup bagi $Y$ apabila ditemukan **minimal satu kasus** di mana $X$ **hadir tetapi** $Y$ **absen**. Dalam jamuan makan, Ann makan sup tomat, ayam, anggur putih, dan pai, lalu tetap hidup ($Y$ absen). Cukup satu kasus Ann itu saja untuk menyingkirkan sup tomat, ayam, anggur putih, dan pai secara deduktif sebagai syarat cukup kematian. Perhatikan polanya: untuk menggugurkan syarat cukup kematian, kita wajib melihat **orang-orang yang selamat** ($Y$ absen).

* **Uji 2 — Uji Positif Syarat Cukup (Induktif)**: Kita memiliki alasan induktif yang kuat untuk meyakini $X$ adalah syarat cukup bagi $Y$ hanya apabila **keempat syarat berikut terpenuhi serentak** (Kuliah 13):

  1. Tidak ditemukan satu pun kasus di mana $X$ hadir dan $Y$ absen (lolos Uji Negatif).

  2. Kita telah menguji beragam kasus, termasuk kasus di mana $X$ hadir dan kasus di mana $Y$ absen (mencegah kesimpulan konyol seperti *"sup kacang polong mematikan"* padahal tidak ada seorang pun yang memakannya, atau gagal menyaring kandidat jika semua tamu meninggal).

  3. Jika ada **hipotesis tandingan** lain yang sama-sama belum gugur (misalnya *ikan* dan *kue* yang sama-sama dimakan Barney yang meninggal), kita wajib menguji kasus pemisah: satu kasus dengan kue tanpa ikan (Doug makan kue tanpa ikan lalu hidup sehingga kue gugur) dan satu kasus dengan ikan tanpa kue (Emily makan ikan tanpa kue lalu meninggal).

  4. Kita telah menguji cukup banyak variasi kasus dengan dukungan pengetahuan latar (memastikan racun tidak berasal dari gelas air atau suntikan) sehingga seandainya ada contoh tandingan, besar peluang kita sudah menemukannya.
     Karena bersifat induktif, lolos Uji Positif tetap **tidak menjamin kepastian deduktif**: begitu data tamu baru masuk—Gertrude makan ikan dan tetap hidup—klaim bahwa ikan adalah syarat cukup tunggal langsung gugur seketika.

* **Uji 3 — Uji Negatif Syarat Perlu (Deduktif, dengan syarat keadaan normal & premis akurat)**: $X$ **bukan** syarat perlu bagi $Y$ apabila ditemukan **minimal satu kasus** di mana $X$ **absen tetapi** $Y$ **hadir**. Dalam jamuan makan, Barney meninggal tanpa memakan pai atau es krim; Emily meninggal tanpa memakan kue; Fred meninggal tanpa memakan sup tomat. Cukup satu kasus tersebut untuk membuktikan secara deduktif bahwa pai, es krim, kue, dan sup tomat bukan syarat perlu kematian. Perhatikan polanya: untuk menggugurkan syarat perlu kematian, kita wajib melihat **orang-orang yang meninggal** ($Y$ hadir).

* **Uji 4 — Uji Positif Syarat Perlu (Induktif)**: Persis cermin dari Uji Positif Syarat Cukup dengan menukar posisi *hadir* dan *absen* pada keempat klausanya (lolos Uji Negatif Syarat Perlu; menguji variasi kasus saat $X$ absen dan saat $Y$ hadir; menguji kasus pemisah terhadap **hipotesis tandingan** syarat perlu; serta cakupan variasi kasus yang memadai dengan pengetahuan latar). Pada Kuliah 15, ketika sup tomat, ikan, dan anggur merah sama-sama bertahan sebagai kandidat syarat perlu, peneliti memeriksa tiga tamu tambahan sebagai kasus pemisah: Fred (ikan + anggur merah tanpa sup tomat, lalu meninggal → menggugurkan sup tomat sebagai syarat perlu), Gertrude (ikan + sup tomat tanpa anggur merah, hidup), dan Harold (sup tomat + anggur merah tanpa ikan, hidup). Hasilnya, tinggal ikan dan anggur merah yang bertahan sebagai kandidat syarat perlu.

### 4.3. Kondisi Kompleks (*Complex Conditions*) dan Asumsi Kausal Kontrafaktual

Apa yang terjadi pada kasus *The Banquet* setelah data delapan tamu (Ann hingga Harold) lengkap? Baik *ikan* maupun *anggur merah* sama-sama gugur sebagai syarat cukup tunggal (Gertrude makan ikan tanpa anggur merah dan selamat; Harold minum anggur merah tanpa ikan dan selamat), namun keduanya sama-sama bertahan sebagai syarat perlu. Kuliah 16 Duke University memecahkan misteri ini lewat **kondisi kompleks (*complex conditions*)**, yang dapat berbentuk **negasi** (*tidak* $X$), **disjungsi** ($W$ *atau* $X$, ketika suatu akibat dapat dipicu lebih dari satu jalur penyebab independen), maupun **konjungsi** ($W$ *dan* $X$ *bersama-sama*). Pada *The Banquet*, setiap tamu yang mengonsumsi konjungsi **ikan dan anggur merah sekaligus** meninggal, dan tidak ada satu pun tamu yang meninggal tanpa mengonsumsi kombinasi keduanya. Dengan demikian, kombinasi *ikan dan anggur merah* sekaligus memenuhi uji sebagai **syarat perlu dan syarat cukup** kematian (diilustrasikan dengan mekanisme koki yang meracuni tamu yang memadukan anggur merah dengan masakan ikannya). Dalam dunia nyata—termasuk kasus Dinas Kesehatan Kecamatan Timur—kejadian jarang dipicu satu faktor tunggal, melainkan gabungan kondisi kompleks (misalnya paparan emisi partikulat *dan* musim kemarau kering tanpa sirkulasi angin).

Selain uji syarat perlu/cukup, ada satu fondasi filosofis yang sangat sering diuji dalam soal TIU CPNS tipe *Mencari Asumsi Kausal* (seperti `IND-10` di Bagian 6.4), yakni **asumsi kausal kontrafaktual (*counterfactual causal assumption*)**. Setiap kali seseorang mengklaim *"kebijakan* $X$ *menyebabkan kerusakan* $Y$*"*, argumen tersebut diam-diam bertumpu pada asumsi kontrafaktual: **seandainya kebijakan** $X$ **tidak dilakukan (dalam kondisi latar yang sama), kerusakan** $Y$ **tidak akan terjadi atau tidak akan sebesar itu**. Apabila tanpa kebijakan $X$ pun kerusakan $Y$ tetap terjadi dalam skala yang sama besar, klaim bahwa $X$ adalah penyebabnya langsung runtuh.

### 4.4. Matriks Empat Uji Kausal (Syarat Cukup vs. Syarat Perlu)

Tabel berikut menyatukan asimetri logis antara uji negatif deduktif dan uji positif induktif agar Anda dapat membedakan bukti penggugur syarat cukup dan syarat perlu secara instan:

| Jenis Uji | Target Kesimpulan | Sifat Logis | Bukti Kunci yang Dicari | Contoh Singkat (*The Banquet*) | 
| ----- | ----- | ----- | ----- | ----- | 
| **Uji Negatif Syarat Cukup** | $X$ **bukan** syarat cukup bagi $Y$ | **Deduktif** (sah bila keadaan normal & data akurat) | Cukup 1 kasus: $X$ **hadir,** $Y$ **absen** | Ann makan sup tomat lalu hidup → sup tomat bukan syarat cukup kematian. | 
| **Uji Positif Syarat Cukup** | $X$ berpeluang besar syarat cukup bagi $Y$ | **Induktif** (*defeasible*) | 4 syarat serentak (lolos uji negatif, variasi kasus, pisahkan pesaing, pengetahuan latar) | Ikan bertahan saat kue gugur oleh Doug, tetapi tetap gugur jika Gertrude selamat. | 
| **Uji Negatif Syarat Perlu** | $X$ **bukan** syarat perlu bagi $Y$ | **Deduktif** (sah bila keadaan normal & data akurat) | Cukup 1 kasus: $X$ **absen,** $Y$ **hadir** | Fred meninggal tanpa sup tomat → sup tomat bukan syarat perlu kematian. | 
| **Uji Positif Syarat Perlu** | $X$ berpeluang besar syarat perlu bagi $Y$ | **Induktif** (*defeasible*) | 4 syarat serentak (cermin hadir/absen dari uji positif syarat cukup) | Baik ikan maupun anggur merah bertahan hingga diuji sebagai kondisi kompleks. | 

Keempat uji di atas sangat ampuh untuk peristiwa biner (*mati/hidup*, *makan ikan/tidak makan ikan*). Namun, bagaimana jika dua variabel yang kita hadapi tidak bersifat biner, melainkan berubah dalam skala derajat—seperti kadar polutan udara dan jumlah pasien puskesmas? Di sinilah kita memerlukan teori korelasi, empat kriteria kausalitas, dan metode manipulasi eksperimental.

## 5. Pilar Ketiga: Korelasi vs. Kausalitas, Empat Kriteria Kausalitas, & Sesat Pikir Kausal

### 5.1. Metode Variasi Beriringan (*Concomitant Variation*) & Empat Kemungkinan Korelasi

Dalam Kuliah 17 *Think Again III*, dijelaskan bahwa banyak hubungan kausal di dunia nyata melibatkan **sifat berderajat (*properties that come in degrees*)**—seperti kadar karbon dioksida (CO₂) dan suhu rata-rata global yang dikaji Intergovernmental Panel on Climate Change (IPCC), bobot tubuh dan waktu tempuh pelari, atau tingkat pengangguran dan tingkat upah. Untuk fenomena berderajat, kita menggunakan **Metode Variasi Beriringan** (*Method of Concomitant Variation*) dari John Stuart Mill, yang kini lazim disebut analisis **korelasi**:

* **Korelasi positif**: kenaikan $X$ beriringan dengan kenaikan $Y$, dan penurunan $X$ beriringan dengan penurunan $Y$ (asupan kalori dan berat badan).

* **Korelasi negatif**: kenaikan $X$ beriringan dengan penurunan $Y$, dan sebaliknya (intensitas olahraga dan berat badan).

* **Ketergantungan pada konteks**: dua variabel yang sama bahkan dapat berkorelasi positif pada satu rentang kondisi dan negatif pada rentang lain—tinggi badan dan usia berkorelasi positif sebelum usia 20 tahun, tetapi berkorelasi negatif setelah usia 60 tahun karena menyusutnya jarak antarruas tulang belakang.

Ketika data menunjukkan variabel $A$ dan $B$ berkorelasi (positif maupun negatif), Bradley H. Dowden (*Logical Reasoning*, Bab 14.4) memetakan tiga kelompok penjelasan korelasi—kebetulan, kausalitas langsung ($A \to B$ atau $B \to A$), dan faktor ketiga tersembunyi—yang dipecah lebih rinci oleh Duke University (Kuliah 17) menjadi **empat kemungkinan kausal** (**hipotesis tandingan**) yang wajib diuji sebelum menyimpulkan apa pun:

1. $A$ **menyebabkan** $B$: misalnya kecepatan berkendara tinggi menyebabkan meningkatnya kecelakaan fatal.

2. $B$ **menyebabkan** $A$ **(kausalitas terbalik)**: karena korelasi bersifat simetris ($A$ berkorelasi dengan $B$ persis sama artinya dengan $B$ berkorelasi dengan $A$), bisa jadi justru $B$ yang memicu $A$.

3. **Faktor ketiga tersembunyi** $C$ **(variabel perancu / *lurking factor*) menyebabkan** $A$ **dan** $B$ **sekaligus (korelasi semu)**: misalnya gigi kuning berkorelasi dengan kanker paru-paru bukan karena gigi kuning menyebabkan kanker, melainkan karena kebiasaan merokok ($C$) menyebabkan keduanya; ukuran sepatu anak berkorelasi dengan kerapian tulisan tangan karena kematangan fisik ($C$) menyebabkan keduanya. Contoh sosial paling tajam dari Kuliah 17: pada tahun 1960-an kepemilikan televisi di rumah berkorelasi *positif* dengan prestasi sekolah karena saat itu televisi barang mahal yang umumnya dimiliki keluarga berstatus sosial-ekonomi tinggi ($C$); sebaliknya pada tahun 1990-an korelasinya berbalik menjadi *negatif* karena orang tua yang peduli pendidikan justru secara aktif menyingkirkan televisi dari rumah dan memperbanyak buku agar anak lebih gemar membaca ($C'$).

4. **Kebetulan murni (*accidental correlation*)**: misalnya pertumbuhan tinggi badan seorang anak berkorelasi positif dengan pertumbuhan pohon di luar jendela rumahnya—keduanya bertumbuh seiring waktu tanpa saling memengaruhi dan tanpa satu penyebab biologis bersama.

### 5.2. Empat Kriteria Kausalitas Dowden & Metode Manipulasi Eksperimental

Untuk menilai apakah sebuah korelasi observasional layak diangkat menjadi hubungan sebab-akibat, Bradley H. Dowden (*Logical Reasoning*, Bab 14.5) menetapkan **Empat Kriteria Hubungan Kausal** di luar sekadar urutan waktu:

1. **Hubungan Temporal (*Temporal Relation*)**: Sebab harus mendahului akibat. Jika olahraga secara teratur mendahului penurunan berat badan, kemungkinan bahwa penurunan berat badan menyebabkan olahraga tersebut dapat disingkirkan. Namun, untuk proses panjang yang berjalan berbarengan (seperti polusi dan hujan asam), urutan waktu saja sering sulit dipisahkan.

2. **Keteraturan (*Regularity*)**: Hubungan antara $A$ dan $B$ muncul secara konsisten dan berulang di lintas studi, lintas lokasi, dan beragam kelompok, bukan hanya kebetulan satu kali.

3. **Kekuatan Asosiasi (*Strength*)**: Semakin kuat derajat keterkaitan statistik antara perubahan $A$ dan perubahan $B$, semakin kecil kemungkinan hubungan itu sekadar kebetulan acak (meski tetap harus diperiksa terhadap **variabel perancu**).

4. **Koherensi (*Coherence*)**: Hubungan tersebut selaras dengan pengetahuan ilmiah mapan dan memiliki mekanisme kausal yang masuk akal (seperti efek rumah kaca yang menjelaskan bagaimana CO₂ memerangkap panas matahari).

Apabila data observasional dan urutan waktu belum cukup untuk memisahkan $A \to B$, $B \to A$, dan **variabel perancu** $C$, sains menggunakan pendekatan intervensi berupa **Metode Manipulasi** (Duke University, Kuliah 17) dan **Eksperimen Terkontrol** (Dowden, Bab 14.7). Gagasan dasarnya sederhana tetapi tajam: kita memanipulasi $A$ secara sengaja lalu mengamati apakah $B$ ikut berubah, dan secara simetris memanipulasi $B$ untuk melihat apakah $A$ ikut berubah. Pada kereta api uap, gerak/kerja mesin kereta ($A$, didorong kayu bakar) menyebabkan keluarnya uap buangan ($B$): memanipulasi kerja mesin langsung mengubah keluaran uap, tetapi memanipulasi uap buangan dengan meniupnya memakai angin tidak mengubah gerak kereta. Demikian pula ketika industri rokok dahulu berdalih secara licin bahwa *"bukan rokok yang menyebabkan kanker paru, melainkan gejala awal kanker paru yang membuat orang ingin merokok untuk meredakan rasa tak nyaman"* ($B \to A$), uji manipulasi laboratorium terhadap hewan sehat yang dipaparkan asap rokok menunjukkan bahwa memanipulasi paparan rokok memicu kanker paru. Namun, Kuliah 17 menekankan satu syarat epistemologis penting: hasil manipulasi eksperimental hanya sah menyingkirkan **hipotesis tandingan** apabila kondisi latar dan **asumsi bantu** eksperimen terkontrol secara ketat (sehingga tidak ada faktor independen lain yang menyusup ke kelompok perlakuan).

### 5.3. Dua Sesat Pikir Kausal Utama & Sintesis Argumen Multi-Bukti

Berdasarkan Kuliah 18 Duke University, dua sesat pikir kausal berikut merupakan pola pengecoh paling sering muncul dalam soal TIU CPNS maupun wacana publik sehari-hari:

* ***Post hoc ergo propter hoc*** ("sesudah ini, maka karena ini"): menyimpulkan bahwa $A$ pasti menyebabkan $B$ semata-mata karena $A$ terjadi sebelum $B$, tanpa menyingkirkan kebetulan atau faktor penyebab lain (seperti anak yang menyangka menekan tombol lift memicu alarm kebakaran, atau staf puskesmas yang menyangka jadwal loket baru menurunkan kasus penyakit).

* **Membalik Sebab dan Akibat (*Confusing Cause and Effect*)**: menyimpulkan $A \to B$ padahal mekanisme nyatanya adalah $B \to A$. Kuliah 18 memberi tiga contoh nyata yang sangat jernih: (1) pegolf yang mengira sakit punggung menyebabkan ayunannya buruk, padahal justru teknik ayunan yang salah dan memelintir tubuh itulah yang memicu sakit punggungnya; (2) pelatih sepak bola Amerika yang mengira seringnya umpan lempar panjang (*forward passes*) menyebabkan tim kalah, padahal justru posisi tim yang sudah tertinggal di kuarter akhir memaksa mereka melempar umpan panjang demi mengejar skor; serta (3) pihak yang menyimpulkan konsumsi nikotin/zat adiktif menyebabkan skizofrenia padahal banyak kasus menunjukkan kondisi skizofrenia yang lebih dulu mendorong penderitanya mengonsumsi zat tersebut.

Sebagai penutup seluruh seri *Think Again III* (Kuliah 19), studi kasus mahasiswa bernama Katrina tentang klaim *"makan cokelat berpeluang besar memperbaiki suasana hati"* memperlihatkan dua pelajaran emas bagi evaluasi argumen nyata. Pertama, argumen kausal yang matang memadukan seluruh perangkat Modul 1A dan 1B secara berlapis: generalisasi dan penerapan ke individu (Bukti 1), uji manipulasi untuk menyingkirkan kausalitas terbalik dengan menanyai orang yang sedang tidak bahagia (Bukti 2), serta pemisahan kandidat pesaing "sedang jatuh cinta vs. makan cokelat" (Bukti 4), sembari kita tetap kritis mendeteksi **variabel perancu** seperti kondisi kerja/gaji yang baik pada pekerja pabrik cokelat (Bukti 3). Kedua, dalam argumen multi-bukti, gugurnya satu dari empat bukti (Bukti 3) tidak otomatis meruntuhkan seluruh kesimpulan apabila tiga bukti lainnya masih menopang secara kuat dan kesimpulannya dikualifikasi secara hati-hati (*berpeluang besar memperbaiki*, bukan *syarat perlu* tunggal untuk bahagia)—meski kita harus ekstra waspada terhadap bias keyakinan pribadi saat menilai kesimpulan yang sudah kita sukai sejak awal.

## 6. Aplikasi Terbimbing (*Worked Examples* menuju *Faded Worked Examples*)

Sesuai pendekatan Teori Beban Kognitif Sweller, pada bagian ini kita mempraktikkan ketiga pilar Modul 1B secara seimbang dan berjenjang: tiga **contoh terpandu penuh** (*worked examples*) untuk membedah penguatan argumen analogi (`IND-23`), penerapan Empat Uji Kausal dan Kondisi Kompleks pada kasus epidemiologi Kecamatan Timur, serta pelemahan klaim kausal lewat variabel perancu (`IND-21`), diikuti tiga **latihan terpandu memudar** (*faded worked examples*) yang menguji kemampuan mandiri Anda secara progresif pada analogi pembantahan (`IND-25`), sesat pikir *post hoc* (`IND-22`), dan asumsi kausal kontrafaktual (`IND-10`).

### 6.1. Contoh Terpandu Penuh 1 (*Worked Example*) — Memperkuat Argumen Analogi Kebijakan (`IND-23`)

Mari kita bedah soal terverifikasi **`IND-23`** (Bank Soal *Batch* 10) menggunakan **Enam Standar Kekuatan Analogi** dari Bagian 3.1:

> **Premis**: Pemerintah Kota S berencana menerapkan jalur khusus sepeda yang terpisah pembatas fisik dari jalur mobil. Sebelumnya, Kota R berhasil menurunkan kecelakaan pesepeda sebesar 45 persen setelah membangun jalur sepeda berpembatas fisik. Oleh karena itu, Kota S diperkirakan akan mengalami penurunan kecelakaan pesepeda yang serupa apabila menerapkan kebijakan tersebut.
>
> **Pertanyaan**: Manakah pernyataan berikut yang, jika benar, paling memperkuat argumen analogi tersebut?
> A. Kota S dan Kota R sama-sama memiliki nama wali kota yang berawalan huruf yang sama.
> B. Kota S dan Kota R memiliki tingkat kepadatan lalu lintas, lebar jalan utama, serta proporsi pengguna sepeda yang hampir sama.
> C. Penduduk Kota R lebih banyak mengonsumsi makanan laut dibandingkan penduduk Kota S.
> D. Kota S memiliki jumlah pabrik sepeda lokal yang lebih banyak daripada Kota R.
> E. Kota S dan Kota R sama-sama berdiri pada abad ke-19 dan memiliki taman kota di pusat pemerintahan.

**Langkah Bedah Sistematis**:

1. **Petakan Struktur Analogi**:

   * *Objek pembanding*: Kota R (menerapkan jalur sepeda berpembatas fisik → berhasil menurunkan kecelakaan pesepeda 45%, sifat $X$).

   * *Objek target*: Kota S (berencana menerapkan kebijakan serupa → diprediksi memperoleh hasil serupa $X$).

2. **Tentukan Syarat Penguatan (Standar 2 — Kemiripan Relevan Secara Kausal)**:

   * Agar hasil keselamatan lalu lintas di Kota R sah dipindahkan ke Kota S, kedua kota harus serupa pada **variabel yang secara langsung memengaruhi dinamika lalu lintas dan risiko tabrakan pesepeda**—seperti kepadatan kendaraan, geometri/lebar jalan, dan proporsi pengguna sepeda.

3. **Evaluasi dan Eliminasi Lima Opsi**:

   * **Opsi A gugur**: Kesamaan huruf awal nama wali kota adalah kemiripan dangkal yang nol relevansinya terhadap keselamatan jalan raya.

   * **Opsi C gugur**: Pola konsumsi makanan laut sama sekali tidak berkaitan secara kausal dengan risiko kecelakaan sepeda.

   * **Opsi D gugur**: Jumlah pabrik sepeda lokal berkaitan dengan manufaktur, bukan tingkat kecelakaan lalu lintas di jalan raya kota tersebut.

   * **Opsi E gugur**: Tahun berdiri kota dan keberadaan taman kota adalah kemiripan historis/estetis yang tidak menentukan efektivitas pembatas fisik jalur sepeda.

   * **Opsi B tepat**: Menunjukkan kemiripan langsung pada tiga variabel kausal inti (*tingkat kepadatan lalu lintas, lebar jalan utama, dan proporsi pengguna sepeda*), sehingga memenuhi Standar 2 dan 3 sekaligus.

### 6.2. Contoh Terpandu Penuh 2 (*Worked Example*) — Uji Syarat Perlu/Cukup & Kondisi Kompleks (Kasus Lapangan Kecamatan Timur)

Sebelum masuk ke soal korelasi dan asumsi kontrafaktual, mari kita terapkan **Matriks Empat Uji Kausal** (Bagian 4.4) langsung pada data pemantauan empat desa di Kecamatan Timur milik Dinas Kesehatan untuk mencari faktor pemicu lonjakan kunjungan ISPA ($Y$ = lonjakan ISPA terjadi):

| Desa | Dekat Cerobong Pabrik ($P$) | Jalur Truk Diesel Berat ($T$) | Asap Lahan Kering ($L$) | Lonjakan ISPA ($Y$) | 
| ----- | ----- | ----- | ----- | ----- | 
| Desa 1 | Hadir | Hadir | Hadir | **Terjadi (**$Y$**)** | 
| Desa 2 | Hadir | Absen | Absen | **Tidak terjadi (**$\neg Y$**)** | 
| Desa 3 | Absen | Hadir | Hadir | **Terjadi (**$Y$**)** | 
| Desa 4 | Absen | Absen | Hadir | **Tidak terjadi (**$\neg Y$**)** | 

**Langkah Bedah Sistematis**:

1. **Terapkan Uji Negatif Syarat Cukup (cari baris** $\neg Y$ **dengan kandidat hadir)**:

   * Pada **Desa 2**, $P$ hadir tetapi $Y$ absen → **dekat cerobong pabrik (**$P$**) bukan syarat cukup** lonjakan ISPA.

   * Pada **Desa 4**, $L$ hadir tetapi $Y$ absen → **asap lahan kering (**$L$**) sendirian bukan syarat cukup** lonjakan ISPA.

2. **Terapkan Uji Negatif Syarat Perlu (cari baris** $Y$ **dengan kandidat absen)**:

   * Pada **Desa 3**, $P$ absen tetapi $Y$ terjadi → **dekat cerobong pabrik (**$P$**) juga bukan syarat perlu** lonjakan ISPA.

   * Sebaliknya, pada seluruh desa yang mengalami lonjakan (Desa 1 dan Desa 3), baik $T$ maupun $L$ selalu hadir sehingga keduanya belum gugur sebagai kandidat syarat perlu.

3. **Evaluasi Kondisi Kompleks (Konjungsi)**:

   * Dari keempat desa, konjungsi **jalur truk diesel berat DAN asap lahan kering (**$T \land L$**)** selalu hadir ketika $Y$ terjadi (Desa 1 dan 3) dan selalu absen ketika $Y$ tidak terjadi (Desa 2 dan 4). Dengan demikian, kombinasi $T \land L$ menjadi kandidat terkuat untuk diuji lanjut melalui Uji Positif di desa-desa lain (termasuk memeriksa kasus pemisah di mana $T$ hadir tanpa $L$).

### 6.3. Contoh Terpandu Penuh 3 (*Worked Example*) — Memperlemah Klaim Kausal dengan Variabel Perancu (`IND-21`)

Sekarang kita terapkan analisis **Empat Kemungkinan Korelasi** dari Bagian 5.1 pada soal terverifikasi **`IND-21`** (Bank Soal *Batch* 10):

> **Premis**: Sebuah penelitian mencatat bahwa sekolah-sekolah yang menyediakan tablet komputer untuk setiap siswa memiliki rata-rata nilai ujian matematika 15 poin lebih tinggi dibandingkan sekolah yang tidak menyediakan tablet. Berdasarkan data tersebut, peneliti menyimpulkan bahwa penggunaan tablet komputer secara langsung meningkatkan kemampuan matematika siswa.
>
> **Pertanyaan**: Manakah pernyataan berikut yang, jika benar, paling memperlemah kesimpulan peneliti?
> A. Sekolah yang mampu menyediakan tablet umumnya adalah sekolah beranggaran besar yang juga memiliki rasio guru lebih ideal dan jam bimbingan matematika tambahan.
> B. Nilai mata pelajaran seni rupa di sekolah penyedia tablet tidak jauh berbeda dengan sekolah lain.
> C. Beberapa guru masih memerlukan waktu dua minggu untuk terbiasa mengoperasikan tablet.
> D. Harga tablet komputer pendidikan cenderung mengalami penurunan dalam tiga tahun terakhir.
> E. Sebagian siswa juga menggunakan tablet komputer di rumah untuk membaca buku cerita.

**Langkah Bedah Sistematis**:

1. **Identifikasi Lompatan Kausal Peneliti**:

   * *Data aktual (korelasi)*: Sekolah penyedia tablet ($A$) berkorelasi positif dengan nilai matematika 15 poin lebih tinggi ($B$).

   * *Kesimpulan peneliti (klaim kausal)*: $A \to B$ (penggunaan tablet secara langsung meningkatkan kemampuan matematika).

2. **Cari Cara Paling Telak Memperlemah Klaim Kausal dari Data Korelasi**:

   * Berdasarkan Bagian 5.1, cara terkuat meruntuhkan lompatan dari korelasi ke kausalitas adalah menghadirkan **faktor ketiga** $C$ **(variabel perancu)** yang memicu baik keberadaan $A$ maupun tingginya $B$ sekaligus (persis seperti contoh kepemilikan televisi dan prestasi sekolah pada tahun 1960-an dalam Kuliah 17).

3. **Evaluasi dan Eliminasi Lima Opsi**:

   * **Opsi B gugur**: Kesimpulan peneliti khusus mengenai kemampuan *matematika*, bukan seni rupa; tidak ada kontradiksi di sini.

   * **Opsi C gugur**: Masa adaptasi singkat dua minggu bagi beberapa guru tidak membantah korelasi selisih nilai 15 poin.

   * **Opsi D gugur**: Tren penurunan harga perangkat di pasar tidak memengaruhi apakah tablet meningkatkan kemampuan matematika siswa.

   * **Opsi E gugur**: Pemakaian tambahan tablet di rumah untuk membaca cerita tidak melemahkan klaim pengaruh tablet terhadap nilai matematika.

   * **Opsi A tepat**: Mengungkap **variabel perancu** klasik—anggaran sekolah yang besar ($C$) membuat sekolah mampu membeli tablet ($A$) sekaligus membiayai rasio guru lebih ideal dan jam bimbingan matematika tambahan yang langsung mendongkrak nilai matematika ($B$).

### 6.4. Latihan Terpandu Memudar (*Faded Worked Examples*) — Uji Mandiri Tiga Pilar (`IND-25`, `IND-22`, & `IND-10`)

Uji penguasaan Anda atas ketiga pilar Modul 1B secara mandiri melalui tiga soal terverifikasi berikut, dengan panduan yang semakin memudar dari Kasus A (3 langkah) hingga Kasus C (2 langkah). Tahan diri untuk tidak membaca kunci di bawah garis pemisah sebelum menuliskan analisis Anda sendiri.

#### Kasus A — Menguji Analogi Pembantahan (`IND-25`, *Batch* 15)

> **Premis**: Sebagian pengamat menilai rencana penggunaan gedung sekolah negeri pada sore hari untuk kelas keterampilan warga sebagai kebijakan yang belum pernah terjadi sebelumnya. Mereka beranggapan fasilitas pendidikan tidak pantas dipakai untuk kegiatan warga umum. Namun, saat ini aula dan lapangan sekolah negeri sudah rutin disewakan pada akhir pekan untuk kegiatan olahraga dan acara warga. Jadi, pemanfaatan gedung sekolah untuk kelas warga pada sore hari bukanlah terobosan radikal yang memutus tradisi.
>
> **Pertanyaan**: Argumen di atas disusun dengan cara ....
> A. mendukung larangan pemakaian fasilitas sekolah dengan membedakan kelas sore dan akhir pekan.
> B. berargumen bahwa manfaat ekonomi kebijakan lebih besar daripada biaya perawatannya.
> C. membantah tuduhan kerusakan fasilitas dengan membuktikan bahwa warga selalu menjaga kebersihan.
> D. menolak keberatan etis dengan membuktikan bahwa kegiatan olahraga warga pasti bermoral.
> E. membantah klaim bahwa suatu kebijakan bersifat radikal dengan menunjukkan kemiripannya dengan praktik yang sudah berjalan.

**Panduan Uji Mandiri (Kasus A)**:

1. Apa posisi penulis terhadap rencana penggunaan gedung sekolah negeri pada sore hari: membela atau melarang? (Gunakan ini untuk langsung mencoret Opsi A).

2. Apa klaim lawan yang secara spesifik dibantah oleh kesimpulan penulis (*"bukanlah terobosan radikal yang memutus tradisi"*)?

3. Strategi penalaran apa yang dipakai penulis lewat contoh penyewaan aula dan lapangan sekolah pada akhir pekan?

#### Kasus B — Menguji Sesat Pikir Kausal *Post Hoc* (`IND-22`, *Batch* 10)

> **Premis**: Manajer proyek berkata: 'Dua hari setelah kami mengganti warna dinding ruang kerja menjadi biru muda, tingkat kesalahan input data tim langsung turun 30 persen. Jelas sekali bahwa cat dinding biru muda itulah yang menyebabkan ketelitian tim meningkat.'
>
> **Pertanyaan**: Kelemahan logika utama pada pernyataan manajer proyek tersebut adalah ....
> A. tidak membandingkan warna dinding ruang kerja dengan warna seragam pegawai.
> B. hanya mengukur penurunan kesalahan sebesar 30 persen dan bukan 100 persen.
> C. menyimpulkan hubungan sebab-akibat hanya karena satu peristiwa terjadi setelah peristiwa lain tanpa menyingkirkan faktor penyebab lain.
> D. tidak menghitung total biaya pengecatan ulang ruang kerja dibandingkan gaji pegawai.
> E. menggunakan warna biru muda yang tidak disukai oleh sebagian besar pekerja kantoran.

**Panduan Uji Mandiri (Kasus B)**:

1. Identifikasi bukti tunggal yang dipakai manajer untuk menyimpulkan cat biru muda sebagai penyebab: apakah ada eksperimen terkontrol, atau semata-mata **urutan waktu** (*"dua hari setelah..."*)?

2. Nama sesat pikir kausal apakah yang terjadi di sini, dan opsi manakah yang merumuskan cacat struktur tersebut secara presisi tanpa terjebak detail tidak relevan?

#### Kasus C — Menguji Asumsi Kausal Kontrafaktual (`IND-10`, *Batch* 10)

> **Premis**: Sejumlah pejabat membantah bahwa kebijakan mereka menyebabkan kerusakan lingkungan yang serius. Namun, fakta menunjukkan sebaliknya. Tahun lalu, atas desakan perusahaan tambang tertentu, pemerintah mencabut peraturan lama yang melarang pembuangan limbah tambang ke aliran sungai. Sejak saat itu, ratusan kilometer aliran sungai penting tertimbun limbah tambang.
>
> **Pertanyaan**: Argumen di atas bergantung pada asumsi manakah berikut ini?
> A. Para pejabat yang membantah tersebut sebenarnya tidak mempercayai pernyataan mereka sendiri.
> B. Pemerintah pada umumnya lebih responsif terhadap tekanan industri tambang daripada aktivis lingkungan.
> C. Tanpa desakan perusahaan tambang, pemerintah tidak akan mencabut larangan pembuangan limbah tersebut.
> D. Seandainya larangan pembuangan limbah tambang ke sungai tidak dicabut, limbah tambang yang masuk ke sungai akan jauh lebih sedikit.
> E. Perusahaan tambang yang mendesak pencabutan larangan termasuk pihak yang menimbun sungai dengan limbah.

**Panduan Uji Mandiri (Kasus C)**:

1. Identifikasi klaim kausal inti penulis: kebijakan $X$ apa yang dituding sebagai penyebab, dan kerusakan $Y$ apa yang menjadi akibatnya?

2. Terapkan **uji negasi asumsi kausal kontrafaktual** (Bagian 4.3) terhadap lima opsi di atas: opsi manakah yang, apabila diingkari, langsung meruntuhkan klaim bahwa $X$ adalah penyebab $Y$?

#### Kunci Verifikasi Mandiri (Bagian 6.4 — Periksa Hanya Setelah Mencoba Sendiri)

**Verifikasi Kasus A (`IND-25`)**:

1. Penulis membela kebijakan tersebut (bukan mendukung larangan), sehingga **Opsi A gugur**. Opsi B, C, dan D juga gugur karena memasukkan topik ekonomi, kebersihan, atau moralitas olahraga yang tidak pernah dibahas teks.

2. Klaim lawan yang dibantah adalah tuduhan bahwa kebijakan itu *"belum pernah terjadi sebelumnya / terobosan radikal"*.

3. Penulis memakai **analogi pembantahan** dengan menunjukkan kemiripannya terhadap praktik penyewaan aula dan lapangan sekolah pada akhir pekan yang sudah rutin berjalan. Jawaban yang tepat adalah **Opsi E**.

**Verifikasi Kasus B (`IND-22`)**:

1. Bukti tunggal manajer hanyalah urutan waktu (*dua hari setelah mengecat dinding, kesalahan turun 30%*) tanpa menyingkirkan faktor lain (misalnya beban kerja yang sedang turun atau pembaruan perangkat lunak input).

2. Ini merupakan sesat pikir ***post hoc ergo propter hoc***, yang dirumuskan secara tepat oleh **Opsi C**. Opsi A, D, dan E gugur karena menyoal detail tidak relevan (seragam, biaya cat, selera warna), sedangkan **Opsi B gugur** karena besaran persentase (30% vs. 100%) tidak pernah mengesahkan maupun membatalkan cacat struktur kausalnya.

**Verifikasi Kasus C (`IND-10`)**:

1. Klaim kausal inti penulis adalah bahwa pencabutan peraturan larangan pembuangan limbah ($X$) menyebabkan tertimbunnya ratusan kilometer sungai oleh limbah tambang ($Y$).

2. Agar pencabutan larangan sah disebut *penyebab* kerusakan sungai, harus berlaku **asumsi kausal kontrafaktual** bahwa seandainya larangan tidak dicabut, limbah tambang yang masuk ke sungai akan jauh lebih sedikit (**Opsi D**). Jika Opsi D diingkari (limbah tetap masuk dalam jumlah sama banyak meskipun larangan tetap berlaku), klaim bahwa pencabutan peraturan itulah penyebab kerusakan langsung runtuh.

3. **Opsi A dan B gugur** karena keyakinan pribadi pejabat dan kecenderungan umum pemerintah tidak dibutuhkan untuk membuktikan dampak satu kebijakan spesifik ini. **Opsi C gugur** karena motif desakan perusahaan tidak menentukan apakah pencabutan aturan itu sendiri menyebabkan kerusakan sungai. **Opsi E gugur** karena siapa pun pelaku pembuangannya (perusahaan pendesak ataupun pihak lain), argumen tetap hanya membutuhkan kepastian bahwa pencabutan aturan itulah yang memicu lonjakan penimbunan limbah.

## 7. Integrasi: Penutup Dunia Terbuka & Jembatan Menuju Dunia Tertutup (Modul 2A)

Dengan tuntasnya Modul 1B, seluruh kerangka penyelidikan **Dinas Kesehatan kabupaten** di Kecamatan Timur kini lengkap secara epistemologis:

* Dari **Modul 1A**, kita menolak survei bias di klinik kawasan industri, menolak anekdot tunggal tokoh warga, memperbarui risiko per individu sesuai kelas acuan tersempit, dan menyingkirkan klaim pabrik semen sebagai penyebab tunggal melalui perbandingan data kecamatan tetangga.

* Dari **Modul 1B**, kita hanya akan mengadopsi larangan truk diesel dari Kabupaten Barat apabila **analogi kausalnya** terbukti relevan (bukan sekadar kemiripan dangkal), kita langsung menolak klaim ***post hoc*** staf puskesmas soal jadwal loket, dan kita merancang uji pengukuran udara terkontrol untuk memisahkan kontribusi emisi pabrik dari **variabel perancu** asap pembakaran lahan kering serta interaksi kondisi kompleks musim kemarau.

Anda kini telah menguasai seluruh **lima rumpun utama Penalaran Induktif** yang hidup di bawah **asumsi dunia terbuka**—yakni **memperluas isi informasi (*ampliative*)**, **dapat digugurkan bukti baru (*defeasible*)**, dan diukur lewat **kekuatan induktif** secara komparatif. Namun, begitu Anda menekan tombol soal berikutnya di layar CAT BKN dan masuk ke subtes **Analitis**, seluruh kaidah penalarannya berubah total 180 derajat. Tidak ada lagi sampel bias, tidak ada lagi bukti tambahan dari luar teks, dan tidak ada lagi peluang "80% benar". Pada **Modul 2A (Penalaran Analitis Bagian 1)**, kita akan kembali ke kasus berjalan kedua kita—penjadwalan giliran loket **Dinas Kependudukan dan Pencatatan Sipil (Dukcapil)**—untuk membedah sistem **syarat dan batasan** tertutup (*constraint satisfaction*), memisahkan status mutlak *Pasti Benar / Pasti Salah / Mungkin Benar*, serta menguasai protokol cepat pola **linear** dan **melingkar**.