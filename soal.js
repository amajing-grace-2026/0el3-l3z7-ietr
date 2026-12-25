/* Bank soal Tes Critical Thinking. Semua soal ditulis sendiri; kerangkanya mengikuti bidang yang
   diukur alat riset (Watson-Glaser, Halpern, tes refleksi kognitif), bukan menyalin soalnya.

   Tipe soal:
   pilih  : satu jawaban.              opsi[], kunci = indeks
   sortir : tiap pernyataan diberi label. label[], isi[{t, k, p}], nilai = bagian yang benar
   ketuk  : ketuk satu kalimat.        kalimat[], kunci = indeks
   kartu  : pilih kartu (boleh lebih dari satu). kartu[], kunci = [indeks]
   dua    : pilih tepat dua.           opsi[], kunci = [indeks, indeks]
   geser  : penggeser 0-100.           penuh [min,max] = 1, dekat [min,max] = 0,5
   angka  : ketik angka.               kunci = angka
   sisi   : pilih pendapat dulu, lalu nilai bukti yang membela pendapat itu
   tebak  : nilai rata-rata bila dijawab asal. Dipakai supaya 0 berarti "setara menebak". */
(function () {
  'use strict';

  window.BIDANG = {
    simpul: { nama: 'Menarik kesimpulan', arti: 'Membedakan yang pasti, yang mungkin, dan yang tidak didukung data.',
      latih: ['Setiap membaca berita, tulis satu kesimpulan lalu beri label: pasti, mungkin, atau belum terbukti.', 'Tanya "apa lagi yang bisa menjelaskan ini?" sebelum setuju dengan satu penjelasan.', 'Balikkan kalimat "jika A maka B". Cek apakah B tanpa A masih mungkin terjadi.'],
      naik: 'Coba uji argumen yang kesimpulannya kamu sukai dengan aturan yang sama ketatnya seperti argumen yang tidak kamu sukai.' },
    asumsi: { nama: 'Membongkar asumsi', arti: 'Menemukan hal yang dianggap benar padahal tidak diucapkan.',
      latih: ['Ambil satu rencana kerjamu, lalu lanjutkan kalimat "ini hanya berhasil kalau..." sebanyak lima kali.', 'Pilih asumsi yang paling berbahaya kalau salah, lalu cari cara termurah untuk mengeceknya.', 'Saat mendengar kata "jadi" atau "berarti", berhenti dan cari loncatan di antaranya.'],
      naik: 'Lakukan pre-mortem: bayangkan rencanamu sudah gagal setahun lagi, lalu tulis asumsi mana yang ternyata keliru.' },
    argumen: { nama: 'Menilai argumen', arti: 'Memisahkan alasan yang kuat dari yang sekadar terdengar meyakinkan.',
      latih: ['Pilih satu tulisan opini. Tulis klaimnya, alasannya, dan buktinya di tiga kolom.', 'Saat berdebat, ulangi dulu pendapat lawan sampai dia bilang "ya, itu maksud saya".', 'Tanya siapa yang disurvei dan siapa yang tidak ikut, bukan hanya berapa banyak.'],
      naik: 'Gambar peta argumen untuk satu isu rumit: klaim di atas, alasan dan sanggahan di bawahnya, lalu cari cabang yang tidak punya bukti.' },
    data: { nama: 'Membaca data dan peluang', arti: 'Tidak terkecoh persentase, sampel kecil, dan angka dasar.',
      latih: ['Ubah setiap persentase jadi jumlah orang: "dari 1.000 orang, berapa yang kena?"', 'Saat ada klaim naik sekian persen, tanya naik dari berapa ke berapa.', 'Lihat ukuran sampelnya sebelum kaget dengan hasil yang ekstrem.'],
      naik: 'Buat prakiraan dengan angka (misalnya "70% proyek ini selesai tepat waktu"), catat, lalu hitung seberapa sering kamu benar.' },
    uji: { nama: 'Menguji dugaan', arti: 'Mencari bukti yang bisa membuktikan dirimu salah.',
      latih: ['Sebelum mengecek dugaan, tulis: "saya akan berubah pikiran kalau ternyata..."', 'Cari pembanding. Kelompok yang tidak mendapat perlakuan sama pentingnya dengan yang mendapat.', 'Curigai hasil dari orang yang memilih ikut sendiri, karena mereka mungkin memang sudah berbeda.'],
      naik: 'Rancang percobaan kecil di pekerjaanmu dengan pembagian acak, walaupun hanya untuk dua versi pesan promosi.' },
    putus: { nama: 'Rem intuisi dan keputusan', arti: 'Menahan jawaban pertama yang terasa benar, lalu menghitung ulang.',
      latih: ['Kalau jawaban muncul dalam dua detik, cek sekali lagi dengan angka contoh.', 'Untuk keputusan yang sudah telanjur keluar uang, tanya: "kalau baru mulai hari ini, saya pilih yang mana?"', 'Beri jeda satu malam untuk keputusan yang sulit dibatalkan.'],
      naik: 'Simpan jurnal keputusan: tulis alasan dan perkiraan hasilnya saat memutuskan, lalu baca lagi tiga bulan kemudian.' }
  };
  window.URUT_BIDANG = ['simpul', 'asumsi', 'argumen', 'data', 'uji', 'putus'];

  window.SOAL = [
    { id: 'kafe', b: 'simpul', tipe: 'sortir', judul: 'Kafe dan Wi-Fi', tebak: 1 / 3,
      cerita: 'Sebuah kafe memasang Wi-Fi gratis pada awal Maret. Dibanding Februari, <b>jumlah pengunjung Maret persis sama</b>, rata-rata lama duduk naik dari 40 jadi 65 menit, dan <b>omzet naik 5%</b>.',
      tanya: 'Hanya dari data itu, beri label tiap pernyataan.', label: ['Pasti benar', 'Belum pasti', 'Pasti salah'],
      isi: [
        { t: 'Rata-rata belanja per pengunjung naik.', k: 0, p: 'Pengunjungnya sama dan omzetnya naik, jadi belanja per orang pasti naik.' },
        { t: 'Wi-Fi gratis yang membuat omzet naik.', k: 1, p: 'Bisa jadi. Bisa juga karena harga naik, menu baru, atau tanggal gajian.' },
        { t: 'Kafe itu sekarang lebih untung.', k: 1, p: 'Omzet bukan laba. Biaya Wi-Fi dan listrik tidak disebutkan.' },
        { t: 'Rata-rata pengunjung sekarang duduk lebih sebentar.', k: 2, p: 'Datanya bilang sebaliknya: 40 menjadi 65 menit.' }
      ], bahas: 'Data hanya memastikan hal yang bisa dihitung darinya. Sebab dan laba butuh data tambahan.' },

    { id: 'proposal', b: 'asumsi', tipe: 'ketuk', judul: 'Proposal kedai kopi', tebak: 1 / 5,
      cerita: 'Temanmu mengajakmu patungan membuka kedai kopi. Ini isi proposalnya.',
      tanya: 'Ketuk satu kalimat yang melompat paling jauh dari buktinya.',
      kalimat: ['Bulan lalu 300 orang mencicipi kopi gratis di stan kami.', 'Sebanyak 240 orang bilang rasanya enak.', 'Berarti 240 orang itu akan jadi pelanggan tetap kalau kedainya buka.', 'Sewa ruko di lokasi itu Rp60 juta setahun.', 'Kami berencana mulai dengan dua barista.'], kunci: 2,
      bahas: 'Bilang enak untuk kopi gratis berbeda dengan rutin membayar. Kalimat lain hanya melaporkan fakta atau rencana.' },

    { id: 'jam', b: 'argumen', tipe: 'sortir', judul: 'Debat grup RW', tebak: 1 / 4, chat: true,
      cerita: 'Grup RW membahas usulmu supaya batas jam malam digeser dari jam 8 ke jam 9.',
      tanya: 'Apa cacat tiap balasan ini?', label: ['Menyerang orangnya', 'Memelintir pendapat', 'Seolah cuma dua pilihan', 'Ikut yang banyak'],
      isi: [
        { t: 'Kamu saja sering telat iuran, tahu apa soal aturan?', k: 0, p: 'Iuranmu tidak ada hubungannya dengan baik buruknya usul itu.' },
        { t: 'Oh, jadi kamu mau anak-anak keluyuran sampai pagi?', k: 1, p: 'Usulmu jam 9, bukan sampai pagi. Pendapatmu diganti versi yang gampang diserang.' },
        { t: 'Tetap jam 8, atau kampung kita jadi sarang maling.', k: 2, p: 'Masih ada pilihan lain, misalnya jam 9 dengan ronda.' },
        { t: 'Semua RW sebelah pakai jam 8. Berarti itu yang benar.', k: 3, p: 'Dipakai banyak orang belum berarti paling tepat.' }
      ], bahas: 'Keempatnya terdengar tegas, tetapi tidak satu pun membahas apakah jam 9 aman atau tidak.' },

    { id: 'alat', b: 'data', tipe: 'geser', judul: 'Alat pemindai berbunyi', tebak: 0.13, penuh: [6, 13], dekat: [3, 20], satuan: '%',
      cerita: 'Dari semua penumpang, <b>1%</b> membawa barang terlarang. Alat pemindai <b>selalu berbunyi</b> untuk mereka. Tetapi alat itu juga salah berbunyi untuk <b>10%</b> penumpang yang tidak membawa apa-apa.',
      tanya: 'Alat berbunyi untuk satu penumpang acak. Berapa peluang dia benar-benar membawa barang terlarang?', kunciTeks: 'sekitar 9%',
      bahas: 'Bayangkan 1.000 penumpang. 10 orang membawa dan semuanya berbunyi. Dari 990 lainnya, 99 ikut berbunyi. Jadi 10 dari 109, sekitar 9%.' },

    { id: 'kilat', b: 'uji', tipe: 'kartu', judul: 'Aturan pesanan KILAT', tebak: 0.13, kunci: [0, 2],
      cerita: 'Tiap kartu pesanan punya jenis di satu sisi dan waktu kirim di sisi lain. Aturannya: <b>jika pesanan KILAT, maka dikirim hari ini.</b>',
      tanya: 'Kartu mana saja yang harus dibalik untuk tahu apakah aturan dilanggar? Pilih seperlunya saja.',
      kartu: ['KILAT', 'REGULER', 'Dikirim besok', 'Dikirim hari ini'],
      bahas: 'Balik KILAT, karena baliknya bisa "besok". Balik "Dikirim besok", karena baliknya bisa KILAT. REGULER boleh dikirim kapan saja, dan "hari ini" tidak pernah melanggar aturan.' },

    { id: 'naikturun', b: 'putus', tipe: 'pilih', judul: 'Naik 50%, diskon 50%', tebak: 0.25,
      cerita: 'Harga sepatu dinaikkan 50%. Minggu depannya, harga baru itu didiskon 50%.',
      tanya: 'Dibanding harga paling awal, harga sekarang...', opsi: ['Sama saja', 'Lebih murah 25%', 'Lebih mahal 25%', 'Lebih murah 50%'], kunci: 1,
      bahas: 'Coba dengan Rp100.000. Naik 50% jadi Rp150.000, lalu diskon 50% jadi Rp75.000. Diskonnya dihitung dari harga yang lebih besar.' },

    { id: 'silogisme', b: 'simpul', tipe: 'sortir', judul: 'Logika saja', tebak: 0.5,
      cerita: 'Anggap kalimat awalnya benar, walaupun terasa aneh. Yang dinilai hanya apakah kesimpulannya <b>pasti mengikuti</b>.',
      tanya: 'Kesimpulannya pasti mengikuti atau tidak?', label: ['Pasti mengikuti', 'Tidak pasti'],
      isi: [
        { t: 'Semua makanan fermentasi tahan bertahun-tahun. Tempe makanan fermentasi. Jadi tempe tahan bertahun-tahun.', k: 0, p: 'Aneh di dunia nyata, tetapi dari dua kalimat awal kesimpulannya pasti.' },
        { t: 'Semua bunga butuh air. Mawar butuh air. Jadi mawar adalah bunga.', k: 1, p: 'Kesimpulannya benar di dunia nyata, tetapi bukan karena alasan itu. Kucing juga butuh air.' },
        { t: 'Sebagian dokter perokok. Sebagian perokok atlet. Jadi sebagian dokter atlet.', k: 1, p: 'Perokok yang dokter dan perokok yang atlet bisa orang yang berbeda.' },
        { t: 'Tidak ada karyawan magang yang punya kartu akses. Rani punya kartu akses. Jadi Rani bukan karyawan magang.', k: 0, p: 'Kalau Rani magang, Rani tidak mungkin punya kartu.' }
      ], bahas: 'Jebakannya: kita mudah menerima kesimpulan yang terdengar benar dan menolak yang terdengar aneh, tanpa mengecek alurnya.' },

    { id: 'rating', b: 'asumsi', tipe: 'pilih', judul: 'Rating 4,9', tebak: 0.25,
      cerita: '"Rating toko kami 4,9 dari 5. Jadi hampir semua pembeli kami puas."',
      tanya: 'Asumsi mana yang harus benar supaya kesimpulan itu kuat?', opsi: ['Toko pesaing ratingnya lebih rendah', 'Pembeli yang puas akan membeli lagi', 'Pembeli yang memberi rating mewakili semua pembeli', 'Rating 4,9 termasuk yang tertinggi di marketplace'], kunci: 2,
      bahas: 'Kalau pembeli yang kecewa lebih sering diam atau langsung pindah toko, rating tinggi tidak menggambarkan semua pembeli. Tiga pilihan lain boleh salah tanpa merusak kesimpulannya.' },

    { id: 'wfh', b: 'argumen', tipe: 'sisi', judul: 'Rumah atau kantor?', tebak: 0.25,
      cerita: 'Pilih dulu pendapatmu. Tidak ada yang salah di langkah ini.',
      tanyaSisi: 'Kebanyakan orang lebih produktif bekerja di...',
      sisi: [
        { n: 'Rumah', bukti: 'Survei terhadap <b>2.000 anggota grup Facebook "Pejuang Kerja dari Rumah"</b>: 91% merasa lebih produktif di rumah.' },
        { n: 'Kantor', bukti: 'Survei terhadap <b>2.000 anggota grup Facebook "Rindu Suasana Kantor"</b>: 91% merasa lebih produktif di kantor.' }
      ],
      tanya: 'Seorang teman mengirim data ini untuk mendukung pendapatmu. Seberapa kuat buktinya?', opsi: ['Sangat kuat, karena respondennya 2.000 orang', 'Lemah, karena respondennya sudah condong ke satu sisi', 'Cukup kuat, karena 91% itu selisih yang telak', 'Lemah, karena masih ada 9% yang tidak setuju'], kunci: 1,
      bahas: 'Responden diambil dari grup yang memang sudah suka. Sampel sebesar apa pun tetap condong. Soal ini sengaja membela pendapatmu sendiri, karena di situlah kita paling jarang teliti.' },

    { id: 'risiko', b: 'data', tipe: 'pilih', judul: 'Judul berita heboh', tebak: 0.25, koran: 'Minuman X Menaikkan Risiko Penyakit Y sebesar 100%!',
      cerita: 'Di isi beritanya: tanpa Minuman X, <b>1 dari 10.000</b> orang terkena penyakit Y. Dengan Minuman X, <b>2 dari 10.000</b>.',
      tanya: 'Mana pembacaan yang paling tepat?', opsi: ['Judulnya bohong, kenaikannya tidak sampai 100%', 'Peminumnya punya peluang 50:50 terkena penyakit Y', 'Hampir semua peminumnya akan terkena penyakit Y', 'Kenaikannya memang 100%, tetapi hanya 1 kasus tambahan per 10.000 peminum'], kunci: 3,
      bahas: 'Dari 1 menjadi 2 memang naik 100%. Tetapi peluang tiap peminum tetap sangat kecil, yaitu 0,02%. Judul hanya memakai angka yang paling seram.' },

    { id: 'pelatihan', b: 'uji', tipe: 'pilih', judul: 'Pelatihan yang manjur?', tebak: 0.25,
      cerita: 'Karyawan yang <b>mendaftar sukarela</b> ke pelatihan ternyata menjual 30% lebih banyak daripada yang tidak ikut.',
      tanya: 'Langkah mana yang paling bisa menguji apakah pelatihannya yang bekerja?', opsi: ['Undi siapa yang ikut lebih dulu, lalu bandingkan penjualan kedua kelompok', 'Tanya peserta apakah pelatihannya bermanfaat', 'Buka pendaftaran sukarela lagi dengan peserta lebih banyak', 'Cari perusahaan lain yang penjualannya naik setelah pelatihan'], kunci: 0,
      bahas: 'Yang mendaftar sukarela mungkin memang lebih rajin sejak awal. Undian membuat kedua kelompok setara, jadi selisihnya bisa dikaitkan dengan pelatihan.' },

    { id: 'kecepatan', b: 'putus', tipe: 'angka', judul: 'Pergi dan pulang', tebak: 0, kunci: 40, satuan: 'km/jam',
      cerita: 'Kamu berangkat ke kota sebelah dengan kecepatan 60 km/jam, lalu pulang lewat jalan yang sama dengan 30 km/jam.',
      tanya: 'Berapa kecepatan rata-rata untuk seluruh perjalanan?',
      bahas: 'Bukan 45. Misalkan jaraknya 60 km: berangkat 1 jam, pulang 2 jam. Total 120 km dalam 3 jam, jadi 40 km/jam. Kamu lebih lama di kecepatan rendah.' },

    { id: 'alarm', b: 'simpul', tipe: 'sortir', judul: 'Alarm gudang', tebak: 1 / 3,
      cerita: 'Aturan mesin yang selalu berlaku: <b>jika alarm berbunyi, lampu merah menyala.</b> Kamu berada di ruang kedap suara dan hanya bisa melihat lampunya.',
      tanya: 'Apa yang bisa disimpulkan tentang alarmnya?', label: ['Pasti berbunyi', 'Pasti tidak berbunyi', 'Belum bisa dipastikan'],
      isi: [
        { t: 'Senin malam: lampu merah menyala.', k: 2, p: 'Lampu bisa menyala karena hal lain. Aturannya tidak bilang "hanya jika".' },
        { t: 'Selasa malam: lampu merah mati.', k: 1, p: 'Kalau alarm berbunyi, lampu pasti menyala. Lampunya mati, jadi alarm tidak berbunyi.' }
      ], bahas: '"Jika A maka B" tidak sama dengan "jika B maka A".' },

    { id: 'tiktok', b: 'asumsi', tipe: 'sortir', judul: 'Iklan untuk anak muda', tebak: 0.5,
      cerita: '"Target kita anak muda, jadi iklannya kita pasang di TikTok supaya mereka melihatnya."',
      tanya: 'Mana yang diam-diam harus dianggap benar oleh pembicara?', label: ['Diasumsikan', 'Tidak perlu'],
      isi: [
        { t: 'Cukup banyak anak muda membuka TikTok.', k: 0, p: 'Tanpa ini, iklannya tidak akan dilihat target.' },
        { t: 'TikTok satu-satunya aplikasi yang dipakai anak muda.', k: 1, p: 'Mereka boleh memakai banyak aplikasi. Alasannya tetap jalan.' },
        { t: 'Iklan TikTok bisa muncul di hadapan pengguna muda.', k: 0, p: 'Kalau iklannya tidak sampai ke mereka, tujuannya gagal.' },
        { t: 'Iklan TikTok lebih murah daripada iklan lain.', k: 1, p: 'Pembicara tidak menyinggung biaya sama sekali.' }
      ], bahas: 'Cara mengecek: balikkan pernyataannya. Kalau alasan pembicara langsung runtuh, itu asumsinya.' },

    { id: 'hp', b: 'argumen', tipe: 'sortir', judul: 'Larang HP di kelas?', tebak: 0.5,
      cerita: 'Anggap semua fakta yang disebut di bawah ini benar.',
      tanya: 'Seberapa kuat tiap alasan untuk menjawab "perlukah HP dilarang di kelas?"', label: ['Kuat', 'Lemah'],
      isi: [
        { t: 'Ya. Sekolah yang melarang HP mengalami lebih sedikit gangguan belajar daripada sekolah serupa yang tidak melarang.', k: 0, p: 'Langsung menjawab pertanyaan dan punya pembanding yang serupa.' },
        { t: 'Ya. Kepala sekolah yang tegas pasti melarang HP.', k: 1, p: 'Membahas citra kepala sekolah, bukan dampak HP.' },
        { t: 'Tidak. Banyak pelajaran di sekolah ini memakai HP untuk kuis dan materi, dan belum ada alat penggantinya.', k: 0, p: 'Menunjukkan kerugian nyata yang terkait langsung dengan larangan.' },
        { t: 'Tidak. Anak saya bawa HP dan nilainya baik-baik saja.', k: 1, p: 'Satu anak tidak bisa mewakili seluruh kelas.' }
      ], bahas: 'Alasan kuat itu relevan dan penting, termasuk saat kamu tidak setuju dengan posisinya.' },

    { id: 'qris', b: 'data', tipe: 'pilih', judul: 'Dua toko, satu tahun', tebak: 0.25,
      cerita: 'Toko Kecil melayani sekitar 10 pembeli per hari, Toko Besar sekitar 200. Di kedua toko, rata-rata <b>separuh</b> pembeli membayar dengan QRIS.',
      tanya: 'Selama setahun, toko mana yang lebih sering punya hari dengan lebih dari 70% pembeli memakai QRIS?', opsi: ['Toko Besar', 'Kira-kira sama', 'Toko Kecil', 'Tidak ada petunjuk sama sekali'], kunci: 2,
      bahas: 'Sampel kecil lebih mudah melenceng jauh. Dari 10 pembeli, 8 orang memakai QRIS sesekali memang terjadi. Dari 200 pembeli, lebih dari 140 orang hampir tidak pernah terjadi.' },

    { id: 'warung', b: 'uji', tipe: 'dua', judul: 'Warung sepi', tebak: 0.4, kunci: [1, 3],
      cerita: 'Penjualan warungmu turun 40% dalam dua minggu. Kamu menduga penyebabnya pesaing baru di seberang jalan.',
      tanya: 'Kamu hanya sempat mengecek dua hal. Mana yang paling bisa menunjukkan dugaanmu benar atau salah?',
      opsi: ['Apakah karyawanmu setuju bahwa pesaing itu penyebabnya', 'Apakah penjualanmu mulai turun sebelum atau sesudah pesaing itu buka', 'Berapa modal yang dikeluarkan pesaing itu', 'Apakah warung lain yang jauh dari pesaing itu juga ikut sepi', 'Apakah ada ulasan jelek tentang warungmu tahun lalu'],
      bahas: 'Kalau turunnya sudah terjadi sebelum pesaing buka, atau warung yang jauh juga sepi, dugaanmu goyah. Tiga hal lain tidak akan mengubah kesimpulan, apa pun hasilnya.' },

    { id: 'kursus', b: 'putus', tipe: 'pilih', judul: 'Telanjur bayar', tebak: 0.25,
      cerita: 'Kamu sudah membayar Rp8 juta untuk sebuah kursus dan <b>uangnya tidak bisa kembali</b>. Untuk lulus, kamu perlu Rp4 juta lagi. Ternyata ada tempat lain dengan sertifikat, mutu, dan lama belajar yang sama, total hanya Rp3 juta.',
      tanya: 'Mana alasan yang paling masuk akal?', opsi: ['Lanjut, supaya Rp8 juta itu tidak sia-sia', 'Lanjut, karena yang lebih mahal pasti lebih baik', 'Pindah, karena kursus yang lama pasti menipu', 'Pindah, karena dari sekarang biayanya lebih kecil untuk hasil yang sama'], kunci: 3,
      bahas: 'Rp8 juta hilang di kedua pilihan, jadi tidak perlu ikut dihitung. Yang tersisa hanya Rp4 juta lawan Rp3 juta untuk hasil yang sama.' }
  ];

  // Tidak masuk skor, karena jawaban tentang diri sendiri mudah dipoles. Hanya dipakai untuk memilih saran.
  window.SIKAP = [
    { t: 'Saya sering mencari alasan mengapa pendapat saya sendiri mungkin salah.', arah: 1 },
    { t: 'Berubah pikiran itu tanda orang tidak punya pendirian.', arah: -1 },
    { t: 'Fakta yang bertentangan dengan keyakinan saya tetap saya periksa dulu, bukan langsung saya tolak.', arah: 1 },
    { t: 'Keyakinan yang penting sebaiknya dipertahankan, walaupun buktinya berkata lain.', arah: -1 }
  ];

  window.YAKIN = [
    { n: 'Menebak', v: 0.3 }, { n: 'Agak yakin', v: 0.55 }, { n: 'Yakin', v: 0.8 }, { n: 'Sangat yakin', v: 0.97 }
  ];

  window.LEVEL = [
    { min: 0, nama: 'Mode Otomatis', teks: 'Kamu masih sering menerima jawaban pertama yang terasa benar. Ini bagian yang paling cepat membaik kalau dilatih.' },
    { min: 25, nama: 'Mulai Curiga', teks: 'Kamu sudah menangkap sebagian jebakan, tetapi belum konsisten. Biasanya lolos saat informasinya terdengar meyakinkan.' },
    { min: 45, nama: 'Penanya Aktif', teks: 'Kamu cukup sering berhenti dan bertanya. Beberapa jenis soal masih bisa mengecohmu, dan sekarang kamu tahu yang mana.' },
    { min: 65, nama: 'Pemikir Tajam', teks: 'Kamu jarang terkecoh dan bisa memisahkan bukti dari kesan. Tinggal menutup beberapa celah.' },
    { min: 82, nama: 'Analis Tangguh', teks: 'Penalaranmu kuat di hampir semua bidang. Tantanganmu sekarang adalah tetap teliti saat topiknya menyangkut dirimu sendiri.' }
  ];

  // ---------- penilaian ----------
  function sama(a, b) { return a.length === b.length && a.slice().sort().join() === b.slice().sort().join(); }
  window.nilaiSoal = function (s, j) { // 0..1
    if (j == null) return 0;
    if (s.tipe === 'pilih' || s.tipe === 'ketuk' || s.tipe === 'angka') return j === s.kunci ? 1 : 0;
    if (s.tipe === 'sisi') return j.o === s.kunci ? 1 : 0;
    if (s.tipe === 'sortir') return s.isi.filter(function (x, n) { return j[n] === x.k; }).length / s.isi.length;
    if (s.tipe === 'geser') return j >= s.penuh[0] && j <= s.penuh[1] ? 1 : j >= s.dekat[0] && j <= s.dekat[1] ? 0.5 : 0;
    if (s.tipe === 'kartu') return sama(j, s.kunci) ? 1 : j.length === 3 && s.kunci.every(function (k) { return j.indexOf(k) > -1; }) ? 0.5 : 0;
    if (s.tipe === 'dua') return j.filter(function (k) { return s.kunci.indexOf(k) > -1; }).length / 2;
    return 0;
  };
  function bagian(s) { return s.tipe === 'sortir' ? s.isi.length : s.tipe === 'dua' ? 2 : 1; }
  // Skor dikoreksi tebakan: 0 = setara menjawab asal, 100 = semua tepat. Tiap soal berbobot sama.
  function koreksi(daftar) {
    var r = 0, g = 0;
    daftar.forEach(function (x) { r += x.n; g += x.s.tebak; });
    return Math.max(0, (r - g) / (daftar.length - g)) * 100;
  }
  window.hitungSkor = function (jawab, yakin) {
    var semua = SOAL.map(function (s, i) { return { s: s, n: nilaiSoal(s, jawab[i]), y: yakin[i] }; });
    var per = {};
    URUT_BIDANG.forEach(function (b) { per[b] = Math.round(koreksi(semua.filter(function (x) { return x.s.b === b; }))); });
    // galat baku dari banyaknya jawaban; bagian dalam satu soal dihitung terpisah
    var tot = 0, vr = 0, g = 0;
    semua.forEach(function (x) { tot += x.n; vr += 1 / bagian(x.s); g += x.s.tebak; });
    var p = (tot + 1) / (SOAL.length + 2);
    var galat = Math.sqrt(p * (1 - p) * vr) / (SOAL.length - g) * 100;
    var skor = Math.round(koreksi(semua));
    var ada = semua.filter(function (x) { return x.y != null; });
    var rataYakin = ada.reduce(function (a, x) { return a + YAKIN[x.y].v; }, 0) / (ada.length || 1);
    var rataBenar = ada.reduce(function (a, x) { return a + x.n; }, 0) / (ada.length || 1);
    var lv = LEVEL.filter(function (l) { return skor >= l.min; }).pop();
    return { skor: skor, per: per, bawah: Math.max(0, Math.round(skor - galat)), atas: Math.min(100, Math.round(skor + galat)), galat: galat,
      yakin: Math.round(rataYakin * 100), benar: Math.round(rataBenar * 100), selisih: Math.round((rataYakin - rataBenar) * 100), level: lv,
      nilai: semua.map(function (x) { return x.n; }) };
  };
})();
