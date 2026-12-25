(function () {
  'use strict';
  var GH = 'https://amajing-grace-2026.github.io/', PORTAL = GH + '5bip-xdq3-ghj1/';
  var SIMPAN = 'tesCriticalThinking.v1', N = SOAL.length;
  var $ = function (id) { return document.getElementById(id); };
  function kosong() { return { jawab: new Array(N).fill(null), yakin: new Array(N).fill(null), sikap: SIKAP.map(function () { return null; }), i: 0, selesai: false }; }
  var S = kosong();
  function simpan() { try { localStorage.setItem(SIMPAN, JSON.stringify(S)); } catch (e) { /* mode privat */ } }
  function muat() {
    try { var d = JSON.parse(localStorage.getItem(SIMPAN)); if (d && d.jawab && d.jawab.length === N && d.sikap.length === SIKAP.length) return d; } catch (e) { /* abaikan */ }
    return null;
  }
  function kabar(t) { var k = $('kabar'); k.textContent = t; k.hidden = false; clearTimeout(kabar.t); kabar.t = setTimeout(function () { k.hidden = true; }, 2600); }
  function el(tag, kelas, html) { var e = document.createElement(tag); if (kelas) e.className = kelas; if (html != null) e.innerHTML = html; return e; }
  function tombol(teks, dipilih, klik, kelas) {
    var b = el('button', kelas); b.type = 'button'; b.textContent = teks;
    if (dipilih != null) b.setAttribute('aria-pressed', String(!!dipilih));
    b.onclick = klik; return b;
  }
  function layar(nama) {
    ['mulai', 'soal', 'hasil'].forEach(function (n) { $(n).hidden = n !== nama; });
    $('maju').hidden = nama !== 'soal'; if (nama !== 'soal') $('nomor').textContent = '';
    window.scrollTo(0, 0);
  }

  // ---------- meteran 0-100 ----------
  function garisMeter() {
    var g = '';
    for (var v = 2; v < 100; v += 2) {
      var besar = v % 10 === 0;
      g += '<line x1="' + v + '%" x2="' + v + '%" y1="100%" y2="' + (besar ? '58%' : '80%') + '" stroke="' + (besar ? '#c8321f' : '#14213d') + '" stroke-width="' + (besar ? 2 : 1) + '"/>';
      if (v % 20 === 0) g += '<text x="' + v + '%" y="45%" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="20" fill="#14213d">' + v + '</text>';
    }
    return '<svg aria-hidden="true">' + g + '</svg>';
  }
  function meter(wadah, nilai, tanda) {
    wadah.innerHTML = '<div class="tanda" style="left:46px">' + tanda + '</div><div class="rel"><div class="pita" style="width:0"></div>' + garisMeter() + '<div class="jarum"></div></div>' +
      '<div class="contoh">Contoh di angka 95: Elon Musk.<br>Perumpamaan saja, bukan hasil tes.</div>';
    wadah.setAttribute('role', 'img');
    wadah.setAttribute('aria-label', nilai == null ? 'Skala 0 sampai 100' : 'Skor ' + nilai + ' dari 100');
    var ke = nilai == null ? 50 : nilai;
    var pasang = function () { wadah.querySelector('.pita').style.width = 'calc(' + ke + '% + 4px)'; wadah.querySelector('.tanda').style.left = 'clamp(46px, ' + ke + '%, calc(100% - 46px))'; };
    wadah.offsetWidth; pasang();
    // bila animasi tertahan (tab di latar belakang), langsung tampilkan posisi akhirnya
    setTimeout(function () { ['.pita', '.tanda'].forEach(function (q) { var e = wadah.querySelector(q); if (e) e.style.transition = 'none'; }); }, 1700);
  }

  // ---------- soal ----------
  function lengkap(s, j) {
    if (j == null) return false;
    if (s.tipe === 'sortir') return s.isi.every(function (_, n) { return j[n] != null; });
    if (s.tipe === 'kartu') return j.length > 0;
    if (s.tipe === 'dua') return j.length === 2;
    if (s.tipe === 'sisi') return j.o != null;
    return true;
  }
  function tampilSoal() {
    if (S.i >= N) return tampilSikap();
    var s = SOAL[S.i], i = S.i, w = $('soal'); w.innerHTML = '';
    layar('soal');
    $('nomor').textContent = 'Soal ' + (i + 1) + ' dari ' + N; $('majuIsi').style.width = (i / (N + 1) * 100) + '%';
    var t = el('div', 'tumpuk'); t.style.gap = '18px';
    var h = el('h2', '', s.judul); h.tabIndex = -1; h.style.outline = '0'; t.appendChild(h);
    if (s.koran) t.appendChild(el('div', 'koran', s.koran));
    t.appendChild(el('p', 'cerita', s.cerita));
    var badan = el('div', 'tumpuk'); badan.style.gap = '16px'; t.appendChild(badan);

    var yk = el('div', 'yakin');
    function segar() {
      var siap = lengkap(s, S.jawab[i]);
      yk.className = 'yakin' + (siap ? '' : ' tutup');
      yk.firstChild.textContent = siap ? 'Seberapa yakin dengan jawabanmu? Ketuk untuk lanjut.' : s.tipe === 'sortir' ? 'Beri label semua pernyataan untuk lanjut.' : s.tipe === 'dua' ? 'Pilih dua untuk lanjut.' : s.tipe === 'geser' ? 'Geser dulu untuk lanjut.' : 'Jawab dulu untuk lanjut.';
    }
    function isi(j) { S.jawab[i] = j; simpan(); segar(); }
    function daftarOpsi(opsi, nilai, pilih, kelas) {
      var d = el('div', kelas || 'opsi');
      opsi.forEach(function (o, k) {
        d.appendChild(tombol(o, nilai() === k, function () { pilih(k); Array.prototype.forEach.call(d.children, function (b, n) { b.setAttribute('aria-pressed', String(n === k)); }); }));
      });
      return d;
    }
    var tanya = function (x) { return el('p', 'tanya', x || s.tanya); };

    if (s.tipe === 'pilih') { badan.appendChild(tanya()); badan.appendChild(daftarOpsi(s.opsi, function () { return S.jawab[i]; }, isi)); }
    if (s.tipe === 'ketuk') { badan.appendChild(tanya()); badan.appendChild(daftarOpsi(s.kalimat, function () { return S.jawab[i]; }, isi, 'kalimat')); }
    if (s.tipe === 'sortir') {
      badan.appendChild(tanya());
      var dft = el('div', s.chat ? 'chat' : ''); badan.appendChild(dft);
      s.isi.forEach(function (x, n) {
        var p = el('div', 'pernyataan'); p.appendChild(el('p', s.chat ? 'ucap' : '', x.t));
        var l = daftarOpsi(s.label, function () { return S.jawab[i] ? S.jawab[i][n] : null; }, function (k) { var j = (S.jawab[i] || s.isi.map(function () { return null; })).slice(); j[n] = k; isi(j); }, 'label');
        l.setAttribute('role', 'group'); l.setAttribute('aria-label', x.t);
        p.appendChild(l); dft.appendChild(p);
      });
    }
    if (s.tipe === 'kartu' || s.tipe === 'dua') {
      badan.appendChild(tanya());
      var kd = el('div', s.tipe === 'kartu' ? 'kartu' : 'opsi'); badan.appendChild(kd);
      (s.kartu || s.opsi).forEach(function (o, k) {
        var b = tombol(o, (S.jawab[i] || []).indexOf(k) > -1, function () {
          var j = (S.jawab[i] || []).slice(), ada = j.indexOf(k);
          if (ada > -1) j.splice(ada, 1);
          else if (s.tipe === 'dua' && j.length === 2) return kabar('Sudah dua. Lepas salah satu dulu.');
          else j.push(k);
          b.setAttribute('aria-pressed', String(ada < 0)); isi(j.length ? j : null);
        });
        kd.appendChild(b);
      });
    }
    if (s.tipe === 'geser') {
      badan.appendChild(tanya());
      var ada = S.jawab[i], nl = el('div', 'nilai', ada == null ? '?' : ada + s.satuan), tt = el('div', 'titik', new Array(101).join('<i></i>')); tt.setAttribute('aria-hidden', 'true');
      var r = el('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = ada == null ? 50 : ada; r.setAttribute('aria-label', 'Peluang dalam persen');
      var warnai = function (v) { Array.prototype.forEach.call(tt.children, function (x, n) { x.className = n < v ? 'isi' : ''; }); };
      if (ada != null) warnai(ada);
      r.oninput = function () { nl.textContent = r.value + s.satuan; warnai(+r.value); isi(+r.value); };
      badan.appendChild(nl); badan.appendChild(r); badan.appendChild(tt);
      badan.appendChild(el('p', 'kecil redup', 'Titik merah: dari 100 orang yang membuat alat berbunyi, berapa yang benar-benar membawa.'));
    }
    if (s.tipe === 'angka') {
      badan.appendChild(tanya());
      var k = el('div', 'ketik'), inp = el('input'); inp.type = 'text'; inp.inputMode = 'decimal'; inp.setAttribute('aria-label', s.tanya); if (S.jawab[i] != null) inp.value = S.jawab[i];
      inp.oninput = function () { var v = parseFloat(inp.value.replace(',', '.')); isi(inp.value.trim() === '' || isNaN(v) ? null : v); };
      k.appendChild(inp); k.appendChild(el('span', '', s.satuan)); badan.appendChild(k);
    }
    if (s.tipe === 'sisi') {
      badan.appendChild(tanya(s.tanyaSisi));
      var lanjutan = el('div', 'tumpuk'); lanjutan.style.gap = '16px';
      var isiLanjut = function () {
        lanjutan.innerHTML = ''; var j = S.jawab[i]; if (!j) return;
        lanjutan.appendChild(tanya()); lanjutan.appendChild(el('div', 'bukti', s.sisi[j.sisi].bukti));
        lanjutan.appendChild(daftarOpsi(s.opsi, function () { return S.jawab[i].o; }, function (o) { isi({ sisi: S.jawab[i].sisi, o: o }); }));
      };
      badan.appendChild(daftarOpsi(s.sisi.map(function (x) { return x.n; }), function () { return S.jawab[i] ? S.jawab[i].sisi : null; }, function (n) { isi({ sisi: n, o: null }); isiLanjut(); }, 'label'));
      badan.appendChild(lanjutan); isiLanjut();
    }

    yk.appendChild(el('p'));
    var yl = el('div', 'label');
    YAKIN.forEach(function (y, n) { yl.appendChild(tombol(y.n, S.yakin[i] === n, function () { S.yakin[i] = n; S.i = i + 1; simpan(); tampilSoal(); })); });
    yk.appendChild(yl); t.appendChild(yk); segar();
    if (i > 0) t.appendChild(mundur());
    w.appendChild(t); h.focus({ preventScroll: true });
  }
  function mundur() { var b = tombol('Kembali ke soal sebelumnya', null, function () { S.i--; simpan(); tampilSoal(); }, 'teks'); b.style.justifySelf = 'start'; return b; }

  function tampilSikap() {
    var w = $('soal'); w.innerHTML = ''; layar('soal');
    $('nomor').textContent = 'Terakhir'; $('majuIsi').style.width = (N / (N + 1) * 100) + '%';
    var t = el('div', 'tumpuk'); t.style.gap = '18px';
    var h = el('h2', '', 'Empat pernyataan tentang dirimu'); h.tabIndex = -1; h.style.outline = '0'; t.appendChild(h);
    t.appendChild(el('p', 'cerita', 'Bagian ini tidak memengaruhi angkamu. Jawab jujur supaya sarannya pas.'));
    var lihat = tombol('Lihat angkaku', null, function () { S.selesai = true; simpan(); tampilHasil(); }, 'btn utama besar');
    var cek = function () { lihat.disabled = S.sikap.some(function (x) { return x == null; }); lihat.style.opacity = lihat.disabled ? .45 : 1; };
    SIKAP.forEach(function (x, n) {
      var p = el('div', 'pernyataan'); p.appendChild(el('p', 'tanya', x.t));
      var d = el('div', 'skala');
      for (var v = 1; v <= 5; v++) (function (v) {
        var b = tombol(String(v), S.sikap[n] === v, function () { S.sikap[n] = v; simpan(); cek(); Array.prototype.forEach.call(d.children, function (c, k) { c.setAttribute('aria-pressed', String(k + 1 === v)); }); });
        b.setAttribute('aria-label', v + ' dari 5, ' + ['sangat tidak setuju', 'tidak setuju', 'netral', 'setuju', 'sangat setuju'][v - 1]); d.appendChild(b);
      })(v);
      p.appendChild(d); p.appendChild(el('div', 'ujung', '<span>Sangat tidak setuju</span><span>Sangat setuju</span>')); t.appendChild(p);
    });
    cek(); lihat.style.justifySelf = 'start'; t.appendChild(lihat); t.appendChild(mundur()); w.appendChild(t); h.focus({ preventScroll: true });
  }

  // ---------- hasil ----------
  function urutLemah(h) { return URUT_BIDANG.slice().sort(function (a, b) { return h.per[a] - h.per[b]; }); }
  function daftar(x, tag) { return '<' + (tag || 'ul') + '>' + x.map(function (y) { return '<li>' + y + '</li>'; }).join('') + '</' + (tag || 'ul') + '>'; }
  function saranYakin(h) {
    if (h.selisih >= 12) return 'Rasa yakinmu lebih tinggi daripada ketepatanmu. Sebelum bilang "pasti", sebutkan satu alasan mengapa kamu bisa salah. Catat juga prakiraanmu dengan angka supaya terlihat seberapa sering meleset.';
    if (h.selisih <= -12) return 'Jawabanmu lebih baik daripada yang kamu kira. Saat alasanmu sudah lengkap, sampaikan dengan tegas dan jangan buru-buru mengalah pada orang yang sekadar lebih yakin.';
    return 'Rasa yakinmu cocok dengan ketepatanmu. Kamu cukup tahu kapan kamu tahu dan kapan kamu menebak. Ini kemampuan yang jarang dilatih orang.';
  }
  function sikapRata() { var n = 0; SIKAP.forEach(function (x, k) { var v = S.sikap[k] || 3; n += x.arah > 0 ? v : 6 - v; }); return n / SIKAP.length; }
  function bagianSaran(h) {
    var lemah = urutLemah(h).filter(function (b) { return h.per[b] < 100; }), out = '';
    var kartu = function (b, isi) { return '<div class="saran"><h3>' + BIDANG[b].nama + ', ' + h.per[b] + '</h3><p class="redup">' + BIDANG[b].arti + '</p>' + isi + '</div>'; };
    if (h.skor >= 82) {
      out += '<h2>Yang masih bisa kamu asah</h2>' + (lemah.length ? '<p>Angkamu sudah tinggi, jadi latihannya bukan lagi soal dasar. Ini bidang yang masih menyisakan celah.</p>' : '<p>Semua jawabanmu tepat. Tantangan berikutnya ada di luar tes, saat topiknya menyangkut dirimu sendiri.</p>');
      (lemah.length ? lemah.slice(0, 3) : ['argumen', 'data', 'putus']).forEach(function (b) { out += kartu(b, '<p>' + BIDANG[b].naik + '</p>'); });
    } else {
      var n = h.skor < 45 ? 3 : 2;
      out += '<h2>Cara menaikkan angkamu</h2><p>' + (h.skor < 45 ? 'Mulai dari tiga bidang ini. Cukup sepuluh menit sehari, satu bidang per minggu.' : 'Dua bidang ini paling rendah, jadi ruang naiknya paling besar.') + '</p>';
      lemah.slice(0, n).forEach(function (b) { out += kartu(b, daftar(BIDANG[b].latih)); });
      var kuat = urutLemah(h).pop();
      if (h.skor >= 45) out += '<div class="saran"><h3>Untuk bidang terkuatmu, ' + BIDANG[kuat].nama.toLowerCase() + '</h3><p>' + BIDANG[kuat].naik + '</p></div>';
      var m = lemah.slice(0, 3);
      out += '<div class="saran"><h3>Rencana empat minggu</h3>' + daftar(m.map(function (b, k) { return '<b>Minggu ' + (k + 1) + ':</b> ' + BIDANG[b].latih[k === 0 ? 0 : 1]; }).concat(['<b>Minggu 4:</b> Pakai ketiganya untuk satu keputusan nyata, lalu minta seorang teman mencari kelemahan alasanmu.'])) + '</div>';
    }
    out += '<div class="saran"><h3>Berlatih dengan orang lain</h3><p>Gabungan 341 hasil percobaan pengajaran menunjukkan critical thinking memang bisa dilatih. Hasil terbesarnya muncul dari gabungan diskusi, masalah nyata, dan bimbingan. Cari satu orang yang berani membantahmu.</p></div>';
    if (sikapRata() < 3.5) out += '<div class="saran"><h3>Longgarkan pegangan pada pendapat lama</h3><p>Jawabanmu di bagian akhir menunjukkan kamu cukup berat mengubah pendapat. Coba sekali seminggu, tulis satu hal yang pandanganmu berubah karena bukti baru. Mengubah pendapat karena bukti itu kemampuan, bukan kelemahan.</p></div>';
    return out;
  }
  function teksJawab(s, j) {
    if (j == null) return '(tidak dijawab)';
    if (s.tipe === 'pilih') return s.opsi[j];
    if (s.tipe === 'sisi') return s.opsi[j.o] || '(tidak dijawab)';
    if (s.tipe === 'ketuk') return s.kalimat[j];
    if (s.tipe === 'kartu' || s.tipe === 'dua') return j.map(function (k) { return (s.kartu || s.opsi)[k]; }).join(' + ');
    return String(j).replace('.', ',').replace(/[<>&]/g, '') + (s.satuan === '%' ? '%' : ' ' + s.satuan);
  }
  function teksKunci(s) { return s.kunciTeks || teksJawab(s, s.tipe === 'sisi' ? { o: s.kunci } : s.kunci); }
  function bahas(h) {
    return SOAL.map(function (s, i) {
      var n = h.nilai[i], j = S.jawab[i], st = n === 1 ? ['ok', 'Tepat'] : n > 0 ? ['separuh', s.tipe === 'sortir' ? Math.round(n * s.isi.length) + ' dari ' + s.isi.length + ' tepat' : 'Sebagian tepat'] : ['tidak', 'Belum tepat'];
      var isi = '<p class="redup">' + s.cerita + '</p>';
      if (s.tipe === 'sortir') isi += '<table>' + s.isi.map(function (x, k) {
        var jj = j ? j[k] : null, b = jj === x.k;
        return '<tr><td>' + x.t + '<br><b class="' + (b ? 'ok' : 'tidak') + '">' + (b ? 'Tepat: ' + s.label[x.k] : 'Kamu: ' + (jj == null ? '-' : s.label[jj]) + '. Seharusnya: ' + s.label[x.k]) + '</b><br>' + x.p + '</td></tr>';
      }).join('') + '</table>';
      else isi += '<p>' + s.tanya + '</p><p>Jawabanmu: <b class="' + st[0] + '">' + teksJawab(s, j) + '</b>' + (n === 1 ? '' : '<br>Jawaban tepat: <b>' + teksKunci(s) + '</b>') + '</p>';
      return '<details><summary><span>' + (i + 1) + '. ' + s.judul + '</span><span class="' + st[0] + '">' + st[1] + '</span></summary><div class="bahas">' + isi + '<p>' + s.bahas + '</p>' +
        '<p class="kecil redup">Mengukur: ' + BIDANG[s.b].nama.toLowerCase() + (S.yakin[i] == null ? '' : '. Kamu merasa: ' + YAKIN[S.yakin[i]].n.toLowerCase()) + '</p></div></details>';
    }).join('');
  }
  function lajur(nama, v, kelas) { return '<div class="bar"><div><span>' + nama + '</span><b>' + v + '</b></div><div class="lajur"><i class="' + (kelas || '') + '" style="width:' + v + '%"></i></div></div>'; }
  function iklan() {
    return '<div class="iklan"><div class="foto">' + ['neon', 'toko', 'tower'].map(function (g) { return '<img src="ads/' + g + '.jpg" alt="" loading="lazy">'; }).join('') + '</div><div class="isi">' +
      '<h2>Otakmu sudah kerja keras. Sekarang main dulu.</h2><p>Di portal Amajing Labs ada game, aplikasi, dan tes lain. Semuanya gratis dan langsung jalan di browser.</p>' +
      '<div class="baris"><a class="btn kuning" href="' + PORTAL + '" target="_blank" rel="noopener">Buka portal Amajing Labs</a><a class="btn" href="' + PORTAL + '#/tes" target="_blank" rel="noopener">Coba tes lain</a></div></div></div>';
  }
  function tampilHasil() {
    var h = hitungSkor(S.jawab, S.yakin), w = $('hasil');
    layar('hasil');
    w.innerHTML = '<div class="tumpuk" style="padding-block:30px 26px"><p class="tanya">Angka critical thinking kamu</p><div class="angka">' + h.skor + '<small> / 100</small></div>' +
      '<div class="meter" id="meterHasil"></div><h1 style="font-size:46px">' + h.level.nama + '</h1><p class="cerita">' + h.level.teks + '</p>' +
      '<p class="redup">Kisaran wajar: ' + h.bawah + ' sampai ' + h.atas + '. Tes 18 soal punya ruang meleset, jadi baca angkanya sebagai perkiraan. 0 berarti setara menebak, 100 berarti semua tepat.</p>' +
      '<div class="baris"><button class="btn utama" id="btnBagi" type="button">Bagikan hasil</button><a class="btn" id="btnWa" target="_blank" rel="noopener">WhatsApp</a><button class="btn" id="btnGambar" type="button">Simpan gambar</button></div></div>' +
      '<section class="blok"><h2>Rincian enam bidang</h2>' + URUT_BIDANG.map(function (b) { return lajur(BIDANG[b].nama, h.per[b]); }).join('') + '<p class="kecil redup">Tiap bidang hanya tiga soal. Pakai untuk menentukan latihan, bukan untuk memberi cap.</p></section>' +
      '<section class="blok"><h2>Yakin dan tepat</h2>' + lajur('Rata-rata rasa yakinmu (%)', h.yakin, 't') + lajur('Rata-rata ketepatanmu (%)', h.benar) + '<p>' + saranYakin(h) + '</p></section>' +
      '<section class="blok">' + bagianSaran(h) + '</section>' +
      '<section class="blok">' + iklan() + '</section>' +
      '<section class="blok"><h2>Pembahasan tiap soal</h2><div>' + bahas(h) + '</div></section>' +
      '<section class="blok"><h2>Dasar tes ini</h2><p>Bidang yang diukur mengikuti alat riset seperti Watson-Glaser dan Halpern Critical Thinking Assessment, ditambah soal refleksi kognitif. Semua soalnya ditulis sendiri oleh Amajing Labs.</p>' +
      '<p>Tes ini belum diuji pada kelompok besar, jadi tidak ada peringkat terhadap orang lain. Jangan dipakai untuk menerima karyawan atau mendiagnosis siapa pun.</p>' + daftar([
        '<a href="https://www.pearson.com/content/dam/one-dot-com/one-dot-com/global/Files/efficacy-and-research/reports/Watson-Glaser_One_Page_Summary.pdf" target="_blank" rel="noopener">Ringkasan Watson-Glaser, Pearson</a>',
        '<a href="https://gredos.usal.es/bitstream/handle/10366/155816/DPBPMCC_The%20Halpern%20Critical%20Thinking%20Assessment.pdf?sequence=1" target="_blank" rel="noopener">Kajian Halpern Critical Thinking Assessment</a>',
        '<a href="https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/12/CHU_KR18_ENG_Abrami_2015.pdf" target="_blank" rel="noopener">Cara melatih critical thinking, ringkasan Abrami dkk. 2015</a>',
        '<a href="https://www.stat.berkeley.edu/~aldous/157/Papers/moore_swift.pdf" target="_blank" rel="noopener">Riset kalibrasi rasa yakin, Moore dkk.</a>']) + '</section>' +
      '<section class="blok"><h2>Main dan coba yang lain</h2><div id="kar2"></div><div class="baris"><button class="btn" id="btnUlang" type="button">Ulangi tes</button></div><p class="kecil redup">Soalnya sama, jadi angka di percobaan kedua biasanya naik karena kamu sudah tahu pembahasannya.</p></section>';
    meter($('meterHasil'), h.skor, 'Kamu');
    carousel($('kar2'));
    var url = location.href.split('#')[0], teks = 'Angka critical thinking saya ' + h.skor + ' dari 100 (' + h.level.nama + '). Berapa angkamu?';
    $('btnWa').href = 'https://wa.me/?text=' + encodeURIComponent(teks + ' ' + url);
    $('btnBagi').onclick = function () {
      if (navigator.share) navigator.share({ title: 'Tes Critical Thinking', text: teks, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(teks + ' ' + url).then(function () { kabar('Teks dan link disalin.'); }, function () { kabar('Gagal menyalin.'); });
      else kabar('Browser ini tidak bisa menyalin otomatis.');
    };
    $('btnGambar').onclick = function () { gambar(h).toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'critical-thinking-' + h.skor + '.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }, 'image/png'); };
    $('btnUlang').onclick = function () { if (confirm('Ulangi dari awal? Hasil sekarang akan dihapus.')) { S = kosong(); simpan(); tampilSoal(); } };
  }
  function gambar(h) {
    var c = document.createElement('canvas'), x = c.getContext('2d'), F = '"Barlow Condensed","Arial Narrow",sans-serif'; c.width = 1080; c.height = 1350;
    x.fillStyle = '#14213d'; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = '#fff'; x.font = '600 54px ' + F; x.fillText('Angka critical thinking saya', 80, 150);
    x.font = '700 480px ' + F; x.fillText(h.skor, 64, 600); var lb = x.measureText(String(h.skor)).width;
    x.font = '600 80px ' + F; x.fillStyle = '#aebbd6'; x.fillText('/ 100', 90 + lb, 600);
    x.fillStyle = '#24345a'; x.fillRect(80, 700, 920, 130); x.fillStyle = '#ffc928'; x.fillRect(80, 700, 9.2 * h.skor, 130);
    for (var v = 2; v < 100; v += 2) { var b = v % 10 === 0, dalam = v < h.skor; x.fillStyle = dalam ? (b ? '#c8321f' : '#14213d') : '#8391b3'; x.fillRect(80 + v * 9.2, 830 - (b ? 52 : 26), b ? 4 : 2, b ? 52 : 26); if (v % 20 === 0) { x.font = '700 42px ' + F; x.textAlign = 'center'; x.fillStyle = dalam ? '#14213d' : '#8391b3'; x.fillText(v, 80 + v * 9.2, 760); x.textAlign = 'left'; } }
    x.fillStyle = '#ffc928'; x.font = '700 110px ' + F; x.fillText(h.level.nama, 80, 985);
    x.fillStyle = '#fff'; x.font = '600 46px ' + F; x.fillText('Terkuat: ' + BIDANG[urutLemah(h).pop()].nama, 80, 1070);
    x.fillText('Berapa angkamu?', 80, 1220); x.fillStyle = '#aebbd6'; x.fillText('Amajing Labs', 80, 1280);
    return c;
  }

  // ---------- banner ----------
  var SLIDES = [['b', '5bip-xdq3-ghj1/', 'Amajing Portal'], ['a', 'Gamebalap/', 'Neon Rush'], ['c', 'ti35-1ipi-t3en/', 'Toko Komputer'], ['d', 'wm9d-83sq-y1cx/', 'Amajing Defender'], ['e', '5gcx-64k1-i1w1/', 'Ojek Hujan'], ['f', 'dunia-awal/', 'Dunia Awal', 'f-hp'], ['g', 'ul8v-ddod-vdh3/', 'Warung Kopi Naik Kelas'], ['k', '5bip-xdq3-ghj1/', 'Semua game di Amajing Portal']];
  function carousel(e) {
    e.innerHTML = '<div class="track">' + SLIDES.map(function (s) { return '<a href="' + GH + s[1] + '" target="_blank" rel="noopener"><picture>' + (s[3] ? '<source media="(max-width:640px)" srcset="ads/' + s[3] + '.jpg">' : '') + '<img src="ads/' + s[0] + '.jpg" alt="' + s[2] + '" loading="lazy"></picture></a>'; }).join('') + '</div>';
    var t = e.firstChild, sentuh = 0;
    ['pointerdown', 'focusin', 'mouseenter'].forEach(function (n) { t.addEventListener(n, function () { sentuh = Date.now(); }, { passive: true }); });
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var jam = setInterval(function () {
      if (!t.isConnected) return clearInterval(jam);
      if (!t.clientWidth || document.hidden || Date.now() - sentuh < 8000) return;
      var k = (Math.round(t.scrollLeft / t.clientWidth) + 1) % SLIDES.length;
      t.scrollTo({ left: k * t.clientWidth, behavior: k ? 'smooth' : 'auto' });
    }, 4000);
  }

  // ---------- mulai ----------
  $('daftarUkur').innerHTML = URUT_BIDANG.map(function (b) { return '<li><b>' + BIDANG[b].nama + '.</b> ' + BIDANG[b].arti + '</li>'; }).join('') + '<li><b>Rasa yakin.</b> Seberapa cocok keyakinanmu dengan ketepatanmu. Tidak masuk angka, tetapi ikut dibahas.</li>';
  meter($('meterAwal'), null, 'Kamu?');
  carousel($('kar1'));
  $('btnMulai').onclick = function () { S = kosong(); simpan(); tampilSoal(); };
  // kode LANGSUNG: isi jawaban contoh lalu buka hasil. "LANGSUNG 90" = peluang benar 90% tiap soal.
  function contoh(p) {
    S = kosong();
    var acak = function (n) { return Math.floor(Math.random() * n); }, ya = function () { return Math.random() < p; };
    SOAL.forEach(function (s, i) {
      S.jawab[i] = s.tipe === 'sortir' ? s.isi.map(function (x) { return ya() ? x.k : acak(s.label.length); }) : s.tipe === 'geser' ? (ya() ? 9 : acak(101)) : s.tipe === 'angka' ? (ya() ? 40 : 45) :
        s.tipe === 'kartu' || s.tipe === 'dua' ? (ya() ? s.kunci.slice() : [0, 1 + acak(3)]) : s.tipe === 'sisi' ? { sisi: 0, o: ya() ? s.kunci : acak(4) } : ya() ? s.kunci : acak((s.opsi || s.kalimat).length);
      S.yakin[i] = acak(4);
    });
    S.sikap = SIKAP.map(function () { return 1 + acak(5); }); S.i = N; S.selesai = true;
  }
  $('btnKode').onclick = function () {
    var m = $('kode').value.trim().toUpperCase().match(/^LANGSUNG(?:\s+(\d+))?$/); if (!m) return kabar('Kode tidak dikenal.');
    contoh(m[1] ? Math.min(100, +m[1]) / 100 : 0.7); simpan(); tampilHasil();
  };
  var lama = muat();
  if (lama && lama.selesai) { S = lama; tampilHasil(); }
  else if (lama && lama.i > 0) { var bl = $('btnLanjut'); bl.hidden = false; bl.textContent = 'Lanjut dari soal ' + Math.min(N, lama.i + 1); bl.onclick = function () { S = lama; tampilSoal(); }; }
  window.TESCT = { contoh: contoh, S: function () { return S; }, set: function (d) { S = d; simpan(); tampilHasil(); }, gambar: gambar };

  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
