import type { ServiceEntry } from '@/lib/validate-service';

// Sources for every value are listed in docs/content-sources.md.
const lastCheckedAt = '2026-12-08';

const lontaraUrl = 'https://lontaraplus.makassarkota.go.id/';
const dukcapilUrl = 'https://dukcapil.makassarkota.go.id';
const spmbUrl = 'https://spmb.makassarkota.go.id';

export const seedServices: ServiceEntry[] = [
  {
    slug: 'ktp-elektronik',
    name: 'KTP Elektronik (KTP baru)',
    agency: 'Dukcapil Kota Makassar',
    summary: 'Perekaman wajib datang langsung ke kantor',
    searchWords: [
      'ktp',
      'e-ktp',
      'ektp',
      'ktp-el',
      'ktp elektronik',
      'kartu tanda penduduk',
      'ktp baru',
    ],
    mode: 'in_person',
    modeNote:
      'Perekaman foto, sidik jari, dan iris mata harus dilakukan sendiri, tidak bisa diwakilkan.',
    needsAccount: false,
    accountNote: 'Datang langsung ke kantor Dukcapil untuk perekaman.',
    sourceUrl: 'https://setkab.go.id/?p=145140',
    lastCheckedAt,
    channels: [
      {
        name: 'Layanan online Dukcapil Kota Makassar',
        description: 'Ajukan layanan dan cek progres pengajuan secara online',
        url: dukcapilUrl,
      },
    ],
    documents: [
      'Kartu Keluarga (KK)',
      'Berusia 17 tahun, sudah menikah, atau pernah menikah',
    ],
    offices: [
      {
        name: 'Dinas Kependudukan dan Pencatatan Sipil Kota Makassar',
        address:
          'Jl. Teduh Bersinar, Gn. Sari, Kec. Rappocini, Kota Makassar 90221',
        hours: 'Senin–Jumat 08.00–14.00 WITA, akhir pekan 08.00–12.00 WITA',
      },
    ],
  },
  {
    slug: 'akta-kelahiran',
    name: 'Akta Kelahiran Anak',
    agency: 'Dukcapil Kota Makassar',
    summary: 'Diajukan online, dokumen dikirim lewat email',
    searchWords: [
      'akta kelahiran',
      'akta lahir',
      'akte kelahiran',
      'akte lahir',
      'akta anak',
      'surat lahir',
    ],
    mode: 'online',
    modeNote: null,
    needsAccount: true,
    accountNote:
      'Masuk (login) di situs Dukcapil Kota Makassar sebelum mengajukan.',
    sourceUrl: 'https://dukcapil.makassarkota.go.id/layanan/akta-kelahiran',
    lastCheckedAt,
    channels: [
      {
        name: 'Layanan online Dukcapil Kota Makassar',
        description: 'Ajukan akta kelahiran dan cek progres secara online',
        url: dukcapilUrl,
      },
    ],
    // Official order and wording of "01 Akta Kelahiran Anak".
    documents: [
      'Foto Asli KTP Ayah Pemohon Jika Masih Hidup',
      'Foto Asli KTP Ibu Pemohon Jika Masih Hidup',
      'Foto Asli KTP Pelapor',
      'Foto Asli Kartu Keluarga Terbaru',
      'Foto Asli Surat Keterangan Lahir dari Rumah Sakit/Kelurahan',
      'Foto Asli Ijazah bagi yang Memiliki',
      'Foto Asli Buku Nikah/Akta Perkawinan Orang Tua (Halaman yang Berisi Nama Suami dan Istri)',
      'Foto Asli Formulir Pelaporan Kelahiran yang Telah Diisi',
      'Foto Asli SPTJM Kebenaran Kelahiran (Diisi jika tidak dapat menampilkan Surat Keterangan Lahir dari Rumah Sakit/Kelurahan) dan 2 E-KTP Saksi',
      'Foto Asli SPTJM Pasangan Suami Istri (Diisi jika tidak dapat menampilkan Buku Nikah/Akta Perkawinan) dan 2 E-KTP Saksi',
    ],
    offices: [],
  },
  {
    slug: 'pengaduan',
    name: 'Pengaduan',
    agency: 'Pemkot Makassar dan SP4N-LAPOR!',
    summary: 'Sampaikan aduan lewat Lontara+ atau SP4N-LAPOR!',
    searchWords: [
      'pengaduan',
      'aduan',
      'lapor',
      'laporan',
      'keluhan',
      'komplain',
      'lontara',
    ],
    mode: 'online',
    modeNote: null,
    needsAccount: true,
    accountNote:
      'Lontara+ dan SP4N-LAPOR! sama-sama perlu akun. Lontara+ bisa masuk dengan Google atau email. Untuk SP4N-LAPOR!, daftar dengan nama lengkap, email, dan kata sandi. Laporan bisa dikirim secara anonim atau rahasia.',
    sourceUrl: 'https://sp4n.lapor.go.id/faq',
    lastCheckedAt,
    channels: [
      {
        name: 'Lontara+ – Aduan Masyarakat',
        description: 'Super app Pemkot Makassar untuk layanan dan pengaduan',
        url: lontaraUrl,
      },
      {
        name: 'SP4N-LAPOR!',
        description: 'Kanal pengaduan resmi pemerintah pusat',
        url: 'https://www.lapor.go.id',
      },
    ],
    documents: [
      'Isi atau substansi pengaduan',
      'Pihak yang terlibat',
      'Waktu, lokasi, dan kronologi kejadian',
      'Bukti pendukung jika ada (maksimal 2 MB)',
    ],
    offices: [],
  },
  {
    slug: 'daftar-sekolah',
    name: 'Daftar Sekolah (SD/SMP)',
    agency: 'Dinas Pendidikan Kota Makassar',
    summary: 'Pendaftaran lewat situs SPMB Kota Makassar',
    searchWords: [
      'daftar sekolah',
      'spmb',
      'ppdb',
      'sekolah',
      'sd',
      'smp',
      'murid baru',
    ],
    mode: 'online',
    modeNote: null,
    needsAccount: true,
    accountNote:
      'Cari NISN atau NIK di situs SPMB untuk mendapat nama pengguna dan kata sandi, lalu masuk (login). Jika belum punya NISN, pilih Daftar Akun.',
    sourceUrl: spmbUrl,
    lastCheckedAt,
    channels: [
      {
        name: 'SPMB Kota Makassar',
        description: 'Situs resmi SPMB Dinas Pendidikan Kota Makassar, bagian dari Lontara+',
        url: spmbUrl,
      },
    ],
    documents: [
      'Kartu Keluarga (KK), terbit minimal 1 tahun sebelum pendaftaran untuk jalur domisili',
      'Akta kelahiran atau surat keterangan lahir',
      'Ijazah SD atau Surat Keterangan Lulus (untuk SMP)',
    ],
    offices: [],
  },
];
