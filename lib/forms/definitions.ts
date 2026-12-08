import type { FormDef, Section } from './types'

/** Identitas mahasiswa, dipakai hampir semua form. */
function identitas(opts: { mentor?: boolean; sesi?: boolean } = {}): Section {
  const fields = [
    { id: 'nama', label: 'Nama mahasiswa', type: 'text' as const, span: 6 as const, placeholder: 'Nama lengkap' },
    { id: 'kampus', label: 'Kampus', type: 'text' as const, span: 6 as const, placeholder: 'Nama universitas' },
    { id: 'prodi', label: 'Program studi', type: 'text' as const, span: 6 as const },
    { id: 'semester', label: 'Semester', type: 'text' as const, span: 3 as const, placeholder: 'mis. 8' },
    { id: 'tanggal', label: 'Tanggal', type: 'date' as const, span: 3 as const },
  ]
  if (opts.mentor) {
    fields.push({ id: 'mentor', label: 'Mentor pendamping', type: 'text' as const, span: 6 as const })
  }
  if (opts.sesi) {
    fields.push({ id: 'sesi_ke', label: 'Sesi ke', type: 'text' as const, span: 3 as const, placeholder: 'mis. 4 dari 9' })
  }
  return { id: 'identitas', title: 'Identitas', fields }
}

const PETA_PENGERJAAN: FormDef = {
  slug: 'peta-pengerjaan',
  title: 'Peta Pengerjaan',
  summary: 'Rencana kerja skripsi mahasiswa dari kondisi sekarang sampai target sidang, dipecah per tahap.',
  audience: 'Mentor',
  priority: 1,
  waFields: ['nama', 'kampus', 'tanggal', 'target_sidang'],
  footnote: 'Peta ini rencana kerja, bukan jaminan hasil. Tenggat bisa digeser bersama mentor kalau kondisi berubah.',
  sections: [
    identitas({ mentor: true }),
    {
      id: 'titik-awal',
      title: 'Titik awal',
      desc: 'Rekam kondisi mahasiswa saat peta ini dibuat, supaya progres berikutnya bisa dibandingkan.',
      fields: [
        { id: 'judul', label: 'Judul atau topik yang sedang dikerjakan', type: 'textarea', lines: 2 },
        {
          id: 'tahap_sekarang',
          label: 'Tahap sekarang',
          type: 'radio',
          span: 12,
          options: ['Belum ada judul', 'Judul masih dicari arah', 'Judul sudah disetujui', 'Bab 1 jalan', 'Bab 1 sampai 3 jalan', 'Menunggu seminar proposal', 'Olah data', 'Bab 4 sampai 5', 'Siap sidang akhir'],
        },
        { id: 'pembimbing', label: 'Dosen pembimbing', type: 'text', span: 6, placeholder: 'Nama, atau tulis "belum ditentukan"' },
        { id: 'target_sidang', label: 'Target sidang atau seminar', type: 'text', span: 6, placeholder: 'mis. akhir Maret 2027' },
        { id: 'jam_per_minggu', label: 'Waktu yang realistis dia punya per minggu', type: 'text', span: 6, placeholder: 'mis. 8 jam' },
        { id: 'tenggat_kampus', label: 'Tenggat dari kampus yang mengikat', type: 'text', span: 6, placeholder: 'mis. batas unggah berkas 10 Feb' },
      ],
    },
    {
      id: 'peta',
      title: 'Peta tahap pengerjaan',
      desc: 'Pecah pekerjaan jadi tahap yang bisa diselesaikan dalam satu sampai dua minggu. Satu baris satu tahap.',
      fields: [
        {
          id: 'tahapan',
          label: 'Tahapan',
          type: 'repeater',
          rows: 6,
          columns: [
            { key: 'tahap', label: 'Tahap', width: '15%', placeholder: 'mis. Bab 2' },
            { key: 'output', label: 'Output yang dinilai selesai', width: '31%', type: 'textarea', placeholder: 'mis. 15 jurnal terangkum, kerangka teori jadi' },
            { key: 'tenggat', label: 'Tenggat', width: '13%', placeholder: 'mis. 20 Jan' },
            { key: 'status', label: 'Status', width: '17%', type: 'select', options: ['Belum mulai', 'Jalan', 'Menunggu review', 'Selesai'] },
            { key: 'catatan', label: 'Catatan', width: '24%', type: 'textarea' },
          ],
        },
      ],
    },
    {
      id: 'risiko',
      title: 'Hambatan dan penanganannya',
      fields: [
        {
          id: 'hambatan',
          label: 'Hambatan yang sudah kelihatan',
          type: 'checkboxes',
          options: ['Akses data atau izin penelitian', 'Pembimbing sulit ditemui', 'Kemampuan metodologi', 'Olah data dan statistik', 'Manajemen waktu', 'Biaya', 'Motivasi', 'Lain-lain'],
        },
        { id: 'hambatan_rencana', label: 'Rencana penanganan', type: 'textarea', lines: 3, placeholder: 'Satu hambatan satu langkah konkret, siapa yang melakukan apa.' },
        { id: 'prioritas_minggu_ini', label: 'Tiga hal yang dikerjakan minggu ini', type: 'textarea', lines: 3 },
        { id: 'catatan_mentor', label: 'Catatan mentor', type: 'textarea', lines: 3 },
      ],
    },
    {
      id: 'kesepakatan',
      title: 'Kesepakatan',
      fields: [
        { id: 'ttd_mentor', label: 'Mentor', type: 'text', span: 6, placeholder: 'Nama mentor' },
        { id: 'ttd_mahasiswa', label: 'Mahasiswa', type: 'text', span: 6, placeholder: 'Nama mahasiswa' },
        { id: 'tanggal_sepakat', label: 'Tanggal kesepakatan', type: 'date', span: 6 },
        { id: 'review_berikutnya', label: 'Peta ini ditinjau lagi pada', type: 'text', span: 6, placeholder: 'mis. 2 minggu dari sekarang' },
      ],
    },
  ],
}

const LEMBAR_KOREKSI: FormDef = {
  slug: 'lembar-koreksi',
  title: 'Lembar Koreksi',
  summary: 'Catatan koreksi mentor atas naskah yang dikumpulkan, lengkap dengan perbaikan yang diminta dan tenggatnya.',
  audience: 'Mentor',
  priority: 2,
  waFields: ['nama', 'bagian', 'tanggal', 'tenggat_revisi'],
  sections: [
    identitas({ mentor: true }),
    {
      id: 'naskah',
      title: 'Naskah yang dikoreksi',
      fields: [
        { id: 'bagian', label: 'Bagian yang dikoreksi', type: 'text', span: 6, placeholder: 'mis. Bab 2, subbab 2.1 sampai 2.3' },
        { id: 'versi', label: 'Versi naskah', type: 'text', span: 3, placeholder: 'mis. revisi ke-2' },
        { id: 'tanggal_terima', label: 'Naskah diterima', type: 'date', span: 3 },
        { id: 'jumlah_halaman', label: 'Jumlah halaman yang dibaca', type: 'text', span: 3 },
        {
          id: 'penilaian_umum',
          label: 'Penilaian umum naskah ini',
          type: 'radio',
          span: 9,
          options: ['Sudah layak lanjut', 'Layak lanjut dengan perbaikan kecil', 'Perlu revisi cukup banyak', 'Perlu ditulis ulang'],
        },
      ],
    },
    {
      id: 'sudah-baik',
      title: 'Yang sudah baik',
      desc: 'Tulis dulu yang sudah benar. Ini bukan formalitas, mahasiswa perlu tahu bagian mana yang tidak usah diutak-atik lagi.',
      fields: [{ id: 'sudah_baik', label: 'Bagian yang sudah tepat', type: 'textarea', lines: 3 }],
    },
    {
      id: 'koreksi',
      title: 'Daftar koreksi',
      desc: 'Satu baris satu temuan. Tulis perbaikan yang diminta dalam bentuk perintah yang bisa langsung dikerjakan.',
      fields: [
        {
          id: 'daftar_koreksi',
          label: 'Koreksi',
          type: 'repeater',
          rows: 8,
          columns: [
            { key: 'lokasi', label: 'Halaman atau bagian', width: '14%', placeholder: 'hlm. 12' },
            { key: 'temuan', label: 'Temuan', width: '33%', type: 'textarea' },
            { key: 'perbaikan', label: 'Perbaikan yang diminta', width: '37%', type: 'textarea' },
            { key: 'prioritas', label: 'Prioritas', width: '16%', type: 'select', options: ['Wajib', 'Sebaiknya', 'Opsional'] },
          ],
        },
      ],
    },
    {
      id: 'teknis',
      title: 'Cek teknis penulisan',
      fields: [
        {
          id: 'cek_teknis',
          label: 'Butir teknis',
          type: 'checklist',
          itemNote: true,
          items: [
            'Format mengikuti panduan kampus (margin, spasi, huruf)',
            'Sitasi dalam teks konsisten dan sesuai gaya yang dipakai',
            'Semua sitasi ada di daftar pustaka dan sebaliknya',
            'Tabel dan gambar bernomor serta dirujuk di teks',
            'Bahasa Indonesia baku, kalimat tidak berbelit',
            'Tidak ada tempelan kalimat dari sumber tanpa parafrasa dan sitasi',
          ],
        },
      ],
    },
    {
      id: 'tindak-lanjut',
      title: 'Tindak lanjut',
      fields: [
        { id: 'tenggat_revisi', label: 'Revisi dikumpulkan paling lambat', type: 'text', span: 6, placeholder: 'mis. Senin, 19 Jan, jam 20.00' },
        { id: 'cara_kumpul', label: 'Dikumpulkan lewat', type: 'text', span: 6, placeholder: 'mis. grup WhatsApp, format PDF' },
        { id: 'catatan_penutup', label: 'Catatan penutup untuk mahasiswa', type: 'textarea', lines: 3 },
        { id: 'ttd_mentor', label: 'Dikoreksi oleh', type: 'text', span: 6 },
        { id: 'tanggal_koreksi', label: 'Tanggal koreksi', type: 'date', span: 6 },
      ],
    },
  ],
}

const LAPORAN_PROGRES: FormDef = {
  slug: 'laporan-progres',
  title: 'Laporan Progres',
  summary: 'Laporan berkala mentor tentang progres mahasiswa dalam satu periode, untuk mahasiswa dan orang tua.',
  audience: 'Mentor',
  priority: 3,
  waFields: ['nama', 'periode', 'status_umum', 'tanggal'],
  footnote: 'Laporan ini menggambarkan progres pada periode di atas. Perkembangan tiap mahasiswa berbeda dan bergantung juga pada arahan dosen pembimbing masing-masing.',
  sections: [
    identitas({ mentor: true }),
    {
      id: 'periode',
      title: 'Periode laporan',
      fields: [
        { id: 'periode', label: 'Periode', type: 'text', span: 6, placeholder: 'mis. 1 sampai 31 Januari 2027' },
        { id: 'jumlah_sesi', label: 'Jumlah sesi pada periode ini', type: 'text', span: 3 },
        { id: 'kehadiran', label: 'Kehadiran', type: 'text', span: 3, placeholder: 'mis. 4 dari 4' },
        {
          id: 'status_umum',
          label: 'Status progres keseluruhan',
          type: 'radio',
          span: 12,
          options: ['Di depan rencana', 'Sesuai rencana', 'Sedikit tertinggal', 'Tertinggal dan perlu perhatian'],
        },
      ],
    },
    {
      id: 'progres-bab',
      title: 'Progres per bagian',
      fields: [
        {
          id: 'progres',
          label: 'Bagian',
          type: 'repeater',
          rows: 6,
          columns: [
            { key: 'bagian', label: 'Bagian', width: '22%', placeholder: 'mis. Bab 3' },
            { key: 'status', label: 'Status', width: '20%', type: 'select', options: ['Belum mulai', 'Draf awal', 'Sedang direvisi', 'Menunggu dosen', 'Selesai'] },
            { key: 'persen', label: 'Perkiraan', width: '12%', placeholder: 'mis. 60%' },
            { key: 'catatan', label: 'Catatan', width: '46%', type: 'textarea' },
          ],
        },
      ],
    },
    {
      id: 'isi-laporan',
      title: 'Isi laporan',
      fields: [
        { id: 'kegiatan', label: 'Yang dikerjakan pada periode ini', type: 'textarea', lines: 4 },
        { id: 'capaian', label: 'Capaian yang patut dicatat', type: 'textarea', lines: 3 },
        { id: 'kendala', label: 'Kendala yang muncul', type: 'textarea', lines: 3 },
        { id: 'penanganan', label: 'Yang sudah dilakukan untuk menanganinya', type: 'textarea', lines: 3 },
        { id: 'rencana', label: 'Rencana periode berikutnya', type: 'textarea', lines: 3 },
        { id: 'permintaan', label: 'Yang kami harapkan dari mahasiswa', type: 'textarea', lines: 3, hint: 'Tulis spesifik dan terukur, supaya mudah dicek pada laporan berikutnya.' },
      ],
    },
    {
      id: 'sikap',
      title: 'Catatan sikap kerja',
      desc: 'Penilaian ini soal kebiasaan kerja, bukan soal kemampuan akademik.',
      fields: [
        { id: 'skor_disiplin', label: 'Ketepatan mengumpulkan tugas', type: 'scale', scale: { min: 1, max: 5, minLabel: 'sering terlambat', maxLabel: 'selalu tepat' } },
        { id: 'skor_respons', label: 'Respons terhadap koreksi', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lambat', maxLabel: 'cepat dan tepat' } },
        { id: 'skor_inisiatif', label: 'Inisiatif bertanya dan mencari sumber', type: 'scale', scale: { min: 1, max: 5, minLabel: 'pasif', maxLabel: 'aktif' } },
        { id: 'catatan_sikap', label: 'Catatan tambahan', type: 'textarea', lines: 2 },
      ],
    },
    {
      id: 'ttd',
      title: 'Pengesahan',
      fields: [
        { id: 'ttd_mentor', label: 'Mentor', type: 'text', span: 6 },
        { id: 'tanggal_laporan', label: 'Tanggal laporan', type: 'date', span: 6 },
      ],
    },
  ],
}

const DIAGNOSA_AWAL: FormDef = {
  slug: 'diagnosa-awal',
  title: 'Form Diagnosa Awal',
  summary: 'Diisi mahasiswa sebelum sesi pertama, supaya mentor tahu titik mulai dan kendala sebenarnya.',
  audience: 'Mahasiswa',
  priority: 4,
  waFields: ['nama', 'kampus', 'prodi', 'target_sidang'],
  footnote: 'Isi sejujurnya. Form ini dipakai mentor untuk menyusun rencana kerja kamu, bukan untuk menilai kamu.',
  sections: [
    identitas(),
    {
      id: 'kontak',
      title: 'Kontak',
      fields: [
        { id: 'wa', label: 'Nomor WhatsApp', type: 'text', span: 6, placeholder: '08xx' },
        { id: 'email', label: 'Email', type: 'text', span: 6 },
      ],
    },
    {
      id: 'kondisi',
      title: 'Kondisi skripsi kamu sekarang',
      fields: [
        {
          id: 'tahap',
          label: 'Tahap kamu sekarang',
          type: 'radio',
          options: ['Belum ada judul sama sekali', 'Punya ide, belum jadi judul', 'Judul sudah diajukan, belum disetujui', 'Judul sudah disetujui', 'Bab 1 jalan', 'Bab 1 sampai 3 jalan', 'Menunggu seminar proposal', 'Sudah seminar proposal, lanjut penelitian', 'Olah data', 'Bab 4 sampai 5', 'Siap sidang akhir'],
        },
        { id: 'judul', label: 'Judul atau ide yang ada sekarang', type: 'textarea', lines: 2, placeholder: 'Tulis apa adanya, belum rapi juga tidak masalah.' },
        { id: 'sks_tersisa', label: 'Mata kuliah lain yang masih diambil', type: 'text', span: 6, placeholder: 'mis. tidak ada, atau 6 sks' },
        { id: 'target_sidang', label: 'Target kamu sidang kapan', type: 'text', span: 6, placeholder: 'mis. Juni 2027' },
        { id: 'tenggat', label: 'Tenggat dari kampus yang mengikat', type: 'textarea', lines: 2, hint: 'Batas semester, batas pengajuan judul, batas unggah berkas, dan sejenisnya.' },
      ],
    },
    {
      id: 'pembimbing',
      title: 'Dosen pembimbing',
      fields: [
        { id: 'jumlah_pembimbing', label: 'Jumlah pembimbing', type: 'select', span: 4, options: ['Belum ditentukan', 'Satu', 'Dua'] },
        { id: 'nama_pembimbing', label: 'Nama pembimbing', type: 'text', span: 8 },
        { id: 'frekuensi_bimbingan', label: 'Seberapa sering kamu bisa bimbingan', type: 'select', span: 6, options: ['Belum pernah', 'Kurang dari sekali sebulan', 'Sekali sebulan', 'Dua minggu sekali', 'Tiap minggu'] },
        { id: 'gaya_pembimbing', label: 'Cara pembimbing kamu memberi arahan', type: 'textarea', lines: 2, hint: 'Mis. minta banyak revisi tulisan, lebih fokus ke metode, sulit dihubungi, dan sebagainya.' },
      ],
    },
    {
      id: 'kendala',
      title: 'Kendala',
      fields: [
        {
          id: 'kendala_utama',
          label: 'Yang paling menghambat kamu sekarang',
          type: 'checkboxes',
          hint: 'Boleh pilih lebih dari satu.',
          options: ['Bingung menentukan judul atau topik', 'Tidak tahu cara menyusun rumusan masalah', 'Kesulitan mencari dan membaca jurnal', 'Tidak paham metodologi', 'Tidak paham olah data atau statistik', 'Sulit menulis, tahu isinya tapi tidak bisa menuangkan', 'Akses data atau izin penelitian', 'Pembimbing sulit ditemui', 'Revisi berulang tanpa arah jelas', 'Manajemen waktu', 'Motivasi turun', 'Lain-lain'],
        },
        { id: 'kendala_cerita', label: 'Ceritakan kendala terbesarmu', type: 'textarea', lines: 4, placeholder: 'Semakin spesifik, semakin cepat mentor bisa membantu.' },
        { id: 'sudah_dicoba', label: 'Yang sudah kamu coba untuk mengatasinya', type: 'textarea', lines: 2 },
      ],
    },
    {
      id: 'kemampuan',
      title: 'Peta kemampuan kamu sendiri',
      desc: 'Jawab apa adanya. Tidak ada jawaban yang salah di bagian ini.',
      fields: [
        { id: 'skor_jurnal', label: 'Mencari dan membaca jurnal', type: 'scale', scale: { min: 1, max: 5, minLabel: 'belum bisa', maxLabel: 'lancar' } },
        { id: 'skor_metodologi', label: 'Memahami metodologi penelitian', type: 'scale', scale: { min: 1, max: 5, minLabel: 'belum bisa', maxLabel: 'lancar' } },
        { id: 'skor_statistik', label: 'Olah data atau analisis', type: 'scale', scale: { min: 1, max: 5, minLabel: 'belum bisa', maxLabel: 'lancar' } },
        { id: 'skor_menulis', label: 'Menulis akademik', type: 'scale', scale: { min: 1, max: 5, minLabel: 'belum bisa', maxLabel: 'lancar' } },
        { id: 'alat', label: 'Alat yang sudah kamu pakai', type: 'checkboxes', options: ['Mendeley atau Zotero', 'SPSS', 'SmartPLS', 'Excel untuk olah data', 'NVivo atau Atlas.ti', 'Google Scholar', 'Belum pakai apa pun'] },
      ],
    },
    {
      id: 'komitmen',
      title: 'Waktu dan harapan',
      fields: [
        { id: 'jam_per_minggu', label: 'Waktu yang realistis kamu punya per minggu', type: 'text', span: 6, placeholder: 'mis. 10 jam' },
        { id: 'waktu_luang', label: 'Hari dan jam kamu paling bisa diajak sesi', type: 'text', span: 6, placeholder: 'mis. Sabtu pagi, Rabu malam' },
        { id: 'harapan', label: 'Yang kamu harapkan dari pendampingan ini', type: 'textarea', lines: 3 },
        { id: 'catatan_lain', label: 'Hal lain yang perlu mentor tahu', type: 'textarea', lines: 2, hint: 'Kondisi kesehatan, pekerjaan, urusan keluarga, apa pun yang memengaruhi jadwal kamu.' },
      ],
    },
  ],
}

const UJI_JUDUL: FormDef = {
  slug: 'uji-judul',
  title: 'Uji Kelayakan Judul',
  summary: 'Uji satu judul terhadap kriteria yang biasa ditanyakan dosen, sebelum judul itu diajukan.',
  audience: 'Mahasiswa',
  priority: 5,
  waFields: ['nama', 'judul_utama', 'kesimpulan', 'tanggal'],
  footnote: 'Hasil uji ini alat bantu berpikir. Keputusan akhir tetap pada dosen pembimbing dan ketentuan prodi kamu.',
  sections: [
    identitas(),
    {
      id: 'judul',
      title: 'Judul yang diuji',
      fields: [
        { id: 'judul_utama', label: 'Judul utama', type: 'textarea', lines: 2 },
        { id: 'judul_alt1', label: 'Alternatif pertama', type: 'textarea', lines: 2 },
        { id: 'judul_alt2', label: 'Alternatif kedua', type: 'textarea', lines: 2 },
      ],
    },
    {
      id: 'isi',
      title: 'Bedah judul utama',
      fields: [
        { id: 'variabel_x', label: 'Variabel bebas atau fokus utama', type: 'text', span: 6 },
        { id: 'variabel_y', label: 'Variabel terikat atau hasil yang diamati', type: 'text', span: 6 },
        { id: 'objek', label: 'Objek atau lokasi penelitian', type: 'text', span: 6 },
        { id: 'periode_data', label: 'Periode data', type: 'text', span: 6, placeholder: 'mis. 2022 sampai 2026' },
        { id: 'fenomena', label: 'Fenomena atau masalah nyata yang melatarbelakangi', type: 'textarea', lines: 3, hint: 'Sertakan angka atau fakta kalau ada. Bagian ini yang paling sering ditanya dosen.' },
        { id: 'rumusan', label: 'Rumusan masalah', type: 'textarea', lines: 3 },
        { id: 'tujuan', label: 'Tujuan penelitian', type: 'textarea', lines: 2 },
        { id: 'kebaruan', label: 'Bedanya dengan penelitian yang sudah ada', type: 'textarea', lines: 3 },
      ],
    },
    {
      id: 'metode',
      title: 'Kesiapan metode dan data',
      fields: [
        { id: 'pendekatan', label: 'Pendekatan', type: 'radio', span: 12, options: ['Kuantitatif', 'Kualitatif', 'Campuran', 'Belum yakin'] },
        { id: 'teknik', label: 'Teknik pengumpulan data', type: 'text', span: 6, placeholder: 'mis. kuesioner, wawancara, data sekunder' },
        { id: 'analisis', label: 'Teknik analisis', type: 'text', span: 6, placeholder: 'mis. regresi linear berganda' },
        { id: 'populasi', label: 'Populasi dan sampel', type: 'textarea', lines: 2, placeholder: 'Jumlah, cara mengambil sampel, dan dari mana.' },
        { id: 'akses_data', label: 'Status akses data', type: 'radio', span: 12, options: ['Data sudah di tangan', 'Sudah dipastikan bisa diakses', 'Masih perlu izin', 'Belum tahu'] },
        { id: 'referensi', label: 'Jumlah referensi utama yang sudah kamu punya', type: 'text', span: 6, placeholder: 'mis. 12 jurnal, 8 di antaranya 5 tahun terakhir' },
      ],
    },
    {
      id: 'penilaian',
      title: 'Penilaian kelayakan',
      desc: 'Beri nilai 1 sampai 5 untuk tiap kriteria. Kriteria dengan nilai 1 atau 2 wajib dibenahi sebelum judul diajukan.',
      fields: [
        { id: 'nilai_fenomena', label: 'Masalahnya nyata dan bisa ditunjukkan dengan data', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lemah', maxLabel: 'kuat' } },
        { id: 'nilai_fokus', label: 'Judulnya fokus, tidak terlalu luas', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lemah', maxLabel: 'kuat' } },
        { id: 'nilai_teori', label: 'Ada teori dan referensi yang mendukung', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lemah', maxLabel: 'kuat' } },
        { id: 'nilai_data', label: 'Datanya bisa diperoleh dalam waktu yang tersedia', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lemah', maxLabel: 'kuat' } },
        { id: 'nilai_metode', label: 'Kamu mampu menjalankan metode dan analisisnya', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lemah', maxLabel: 'kuat' } },
        { id: 'nilai_kebaruan', label: 'Ada nilai baru dibanding penelitian sebelumnya', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lemah', maxLabel: 'kuat' } },
        { id: 'nilai_minat', label: 'Kamu betah mengerjakan topik ini berbulan-bulan', type: 'scale', scale: { min: 1, max: 5, minLabel: 'lemah', maxLabel: 'kuat' } },
        { id: 'total', label: 'Total nilai dari 35', type: 'text', span: 6 },
        {
          id: 'kesimpulan',
          label: 'Kesimpulan',
          type: 'radio',
          span: 12,
          options: ['Layak diajukan', 'Layak dengan perbaikan', 'Perlu dirombak', 'Sebaiknya ganti judul'],
        },
        { id: 'perbaikan', label: 'Yang harus dibenahi sebelum diajukan', type: 'textarea', lines: 3 },
        { id: 'catatan_mentor', label: 'Catatan mentor', type: 'textarea', lines: 3 },
      ],
    },
  ],
}

const CHECKLIST: FormDef = {
  slug: 'checklist',
  title: 'Checklist Skripsi',
  summary: 'Daftar periksa seluruh bagian skripsi dan berkas sidang, untuk swaperiksa sebelum naskah dikumpulkan.',
  audience: 'Mahasiswa',
  priority: 6,
  waFields: ['nama', 'bagian_diperiksa', 'tanggal'],
  footnote: 'Checklist ini acuan umum. Panduan resmi prodi kamu tetap yang menentukan.',
  sections: [
    identitas(),
    {
      id: 'lingkup',
      title: 'Lingkup pemeriksaan',
      fields: [
        { id: 'bagian_diperiksa', label: 'Yang sedang diperiksa', type: 'text', span: 6, placeholder: 'mis. naskah lengkap sebelum sidang' },
        { id: 'tanggal_target', label: 'Target dikumpulkan', type: 'text', span: 6 },
      ],
    },
    {
      id: 'bab1',
      title: 'Bab 1 Pendahuluan',
      fields: [
        {
          id: 'cek_bab1',
          label: 'Butir',
          type: 'checklist',
          itemNote: true,
          items: [
            'Latar belakang bergerak dari masalah umum ke masalah penelitian',
            'Ada data atau fakta yang menunjukkan masalahnya nyata',
            'Ada kesenjangan penelitian yang jelas',
            'Rumusan masalah berbentuk pertanyaan dan sejalan dengan judul',
            'Tujuan penelitian menjawab tiap rumusan masalah',
            'Manfaat penelitian dibagi teoretis dan praktis',
            'Batasan penelitian disebutkan',
          ],
        },
      ],
    },
    {
      id: 'bab2',
      title: 'Bab 2 Tinjauan Pustaka',
      fields: [
        {
          id: 'cek_bab2',
          label: 'Butir',
          type: 'checklist',
          itemNote: true,
          items: [
            'Semua variabel di judul dibahas teorinya',
            'Mayoritas rujukan berasal dari lima tahun terakhir',
            'Ada penelitian terdahulu yang dibandingkan, bukan hanya didaftar',
            'Kerangka berpikir digambarkan dan dijelaskan',
            'Hipotesis dirumuskan dan berdasar teori, jika memang diperlukan',
          ],
        },
      ],
    },
    {
      id: 'bab3',
      title: 'Bab 3 Metode Penelitian',
      fields: [
        {
          id: 'cek_bab3',
          label: 'Butir',
          type: 'checklist',
          itemNote: true,
          items: [
            'Jenis dan pendekatan penelitian disebut dengan alasannya',
            'Populasi, sampel, dan cara pengambilan sampel jelas',
            'Definisi operasional tiap variabel ada, lengkap dengan indikator',
            'Instrumen penelitian dilampirkan',
            'Uji validitas dan reliabilitas dijelaskan, jika memang diperlukan',
            'Teknik analisis data sesuai dengan rumusan masalah',
          ],
        },
      ],
    },
    {
      id: 'bab45',
      title: 'Bab 4 dan Bab 5',
      fields: [
        {
          id: 'cek_bab45',
          label: 'Butir',
          type: 'checklist',
          itemNote: true,
          items: [
            'Hasil disajikan berurutan mengikuti rumusan masalah',
            'Tabel dan gambar dibaca, bukan hanya ditempel',
            'Pembahasan mengaitkan hasil dengan teori dan penelitian terdahulu',
            'Hasil yang berbeda dari dugaan ikut dibahas, tidak disembunyikan',
            'Kesimpulan menjawab semua rumusan masalah dan tidak menambah hal baru',
            'Saran ditujukan kepada pihak yang jelas dan bisa dikerjakan',
            'Keterbatasan penelitian disebutkan',
          ],
        },
      ],
    },
    {
      id: 'kelengkapan',
      title: 'Kelengkapan dan format',
      fields: [
        {
          id: 'cek_format',
          label: 'Butir',
          type: 'checklist',
          itemNote: true,
          items: [
            'Halaman judul, pengesahan, dan pernyataan keaslian sesuai format kampus',
            'Abstrak memuat masalah, metode, hasil, dan simpulan',
            'Daftar isi, tabel, dan gambar sesuai halaman sebenarnya',
            'Margin, jenis huruf, ukuran, dan spasi sesuai panduan',
            'Penomoran halaman konsisten',
            'Semua sitasi dalam teks ada di daftar pustaka dan sebaliknya',
            'Lampiran lengkap, termasuk instrumen, data, dan surat izin',
            'Naskah sudah dibaca ulang sekali penuh dari awal sampai akhir',
          ],
        },
      ],
    },
    {
      id: 'sidang',
      title: 'Persiapan sidang',
      fields: [
        {
          id: 'cek_sidang',
          label: 'Butir',
          type: 'checklist',
          itemNote: true,
          items: [
            'Berkas pendaftaran sidang sudah lengkap dan diserahkan',
            'Naskah sudah disetujui pembimbing untuk disidangkan',
            'Slide presentasi siap dan durasinya sudah diukur',
            'Sudah latihan presentasi minimal sekali penuh',
            'Sudah menyiapkan jawaban untuk pertanyaan yang mungkin muncul',
            'Pakaian dan perlengkapan sidang sudah disiapkan',
          ],
        },
        { id: 'sisa_pekerjaan', label: 'Yang masih harus dikerjakan', type: 'textarea', lines: 3 },
      ],
    },
  ],
}

const SIMULASI_SIDANG: FormDef = {
  slug: 'simulasi-sidang',
  title: 'Penilaian Simulasi Sidang',
  summary: 'Lembar penilaian mentor saat mahasiswa menjalani simulasi sidang, termasuk pertanyaan yang muncul.',
  audience: 'Mentor',
  priority: 7,
  waFields: ['nama', 'tanggal', 'total', 'rekomendasi'],
  footnote: 'Penilaian ini simulasi internal untuk latihan. Penilaian sidang yang sebenarnya sepenuhnya kewenangan tim penguji kampus.',
  sections: [
    identitas({ mentor: true }),
    {
      id: 'pelaksanaan',
      title: 'Pelaksanaan simulasi',
      fields: [
        { id: 'jenis', label: 'Jenis', type: 'radio', span: 12, options: ['Simulasi seminar proposal', 'Simulasi sidang akhir'] },
        { id: 'media', label: 'Media', type: 'select', span: 4, options: ['Zoom', 'Tatap muka', 'Lainnya'] },
        { id: 'durasi', label: 'Durasi', type: 'text', span: 4, placeholder: 'mis. 45 menit' },
        { id: 'penguji', label: 'Penguji simulasi', type: 'text', span: 4 },
      ],
    },
    {
      id: 'penilaian',
      title: 'Aspek penilaian',
      desc: 'Nilai 1 sampai 5 untuk tiap aspek.',
      fields: [
        { id: 'n_materi', label: 'Penguasaan isi penelitian', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'n_metode', label: 'Penguasaan metode dan alasan memilihnya', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'n_hasil', label: 'Kemampuan membaca dan menjelaskan hasil', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'n_slide', label: 'Kualitas slide', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'n_presentasi', label: 'Cara menyampaikan, suara, dan kontak mata', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'n_jawab', label: 'Kualitas menjawab pertanyaan', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'n_sikap', label: 'Sikap dan penggunaan bahasa', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'n_waktu', label: 'Pengelolaan waktu presentasi', type: 'scale', scale: { min: 1, max: 5, minLabel: 'kurang', maxLabel: 'sangat baik' } },
        { id: 'total', label: 'Total nilai dari 40', type: 'text', span: 6 },
      ],
    },
    {
      id: 'tanya-jawab',
      title: 'Pertanyaan yang muncul',
      desc: 'Catat pertanyaan penguji simulasi apa adanya, termasuk yang tidak terjawab. Daftar ini bahan latihan mahasiswa.',
      fields: [
        {
          id: 'pertanyaan',
          label: 'Tanya jawab',
          type: 'repeater',
          rows: 6,
          columns: [
            { key: 'tanya', label: 'Pertanyaan', width: '38%', type: 'textarea' },
            { key: 'jawab', label: 'Ringkasan jawaban mahasiswa', width: '38%', type: 'textarea' },
            { key: 'kualitas', label: 'Kualitas', width: '24%', type: 'select', options: ['Terjawab baik', 'Terjawab sebagian', 'Belum terjawab'] },
          ],
        },
      ],
    },
    {
      id: 'tindak-lanjut',
      title: 'Catatan dan rekomendasi',
      fields: [
        { id: 'kuat', label: 'Yang sudah kuat', type: 'textarea', lines: 3 },
        { id: 'perbaiki', label: 'Yang harus diperbaiki sebelum sidang sebenarnya', type: 'textarea', lines: 4 },
        { id: 'latihan', label: 'Latihan yang ditugaskan', type: 'textarea', lines: 3 },
        {
          id: 'rekomendasi',
          label: 'Rekomendasi penguji simulasi',
          type: 'radio',
          span: 12,
          options: ['Siap menghadapi sidang', 'Siap dengan catatan perbaikan', 'Perlu satu simulasi lagi', 'Perlu persiapan ulang menyeluruh'],
        },
        { id: 'ttd_penguji', label: 'Penguji simulasi', type: 'text', span: 6 },
        { id: 'tanggal_simulasi', label: 'Tanggal', type: 'date', span: 6 },
      ],
    },
  ],
}

const RINGKASAN_SESI: FormDef = {
  slug: 'ringkasan-sesi',
  title: 'Ringkasan Sesi',
  summary: 'Catatan singkat satu sesi bimbingan: yang dibahas, yang diputuskan, dan tugas sampai sesi berikutnya.',
  audience: 'Mentor',
  priority: 8,
  waFields: ['nama', 'sesi_ke', 'tanggal', 'sesi_berikutnya'],
  sections: [
    identitas({ mentor: true, sesi: true }),
    {
      id: 'pelaksanaan',
      title: 'Pelaksanaan sesi',
      fields: [
        { id: 'media', label: 'Media', type: 'select', span: 4, options: ['Zoom', 'Tatap muka', 'Chat', 'Telepon'] },
        { id: 'durasi', label: 'Durasi', type: 'text', span: 4, placeholder: 'mis. 60 menit' },
        { id: 'jam', label: 'Jam', type: 'text', span: 4, placeholder: 'mis. 19.00 sampai 20.00' },
        { id: 'agenda', label: 'Agenda yang direncanakan', type: 'textarea', lines: 2 },
      ],
    },
    {
      id: 'isi',
      title: 'Isi sesi',
      fields: [
        { id: 'dibahas', label: 'Yang dibahas', type: 'textarea', lines: 5 },
        { id: 'keputusan', label: 'Keputusan yang diambil', type: 'textarea', lines: 3, hint: 'Mis. metode diganti, judul dipersempit, variabel dikurangi.' },
        { id: 'belum_selesai', label: 'Yang belum selesai dibahas', type: 'textarea', lines: 2 },
      ],
    },
    {
      id: 'tugas',
      title: 'Tugas sampai sesi berikutnya',
      fields: [
        {
          id: 'daftar_tugas',
          label: 'Tugas',
          type: 'repeater',
          rows: 5,
          columns: [
            { key: 'tugas', label: 'Tugas', width: '48%', type: 'textarea' },
            { key: 'oleh', label: 'Oleh', width: '16%', type: 'select', options: ['Mahasiswa', 'Mentor'] },
            { key: 'tenggat', label: 'Tenggat', width: '18%' },
            { key: 'cara', label: 'Dikumpulkan lewat', width: '18%' },
          ],
        },
      ],
    },
    {
      id: 'penutup',
      title: 'Penutup',
      fields: [
        { id: 'sesi_berikutnya', label: 'Sesi berikutnya', type: 'text', span: 6, placeholder: 'mis. Sabtu, 24 Jan, jam 19.00' },
        { id: 'fokus_berikutnya', label: 'Fokus sesi berikutnya', type: 'textarea', lines: 2, span: 6 },
        { id: 'catatan_mentor', label: 'Catatan mentor', type: 'textarea', lines: 3 },
        { id: 'ttd_mentor', label: 'Dicatat oleh', type: 'text', span: 6 },
        { id: 'tanggal_catat', label: 'Tanggal', type: 'date', span: 6 },
      ],
    },
  ],
}

export const FORMS: FormDef[] = [
  PETA_PENGERJAAN,
  LEMBAR_KOREKSI,
  LAPORAN_PROGRES,
  DIAGNOSA_AWAL,
  UJI_JUDUL,
  CHECKLIST,
  SIMULASI_SIDANG,
  RINGKASAN_SESI,
]

export function getForm(slug: string): FormDef | undefined {
  return FORMS.find((f) => f.slug === slug)
}
