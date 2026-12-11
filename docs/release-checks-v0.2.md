# Release checks v0.2

Site: makassar-service-finder.vercel.app

Fill in Result, Pass/Fail and Date while running each check.

## NFR1 Search speed

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| Search with 50 entries (`npm test`, `__tests__/search-performance.test.ts`, at least 200 queries) | 95% of searches under 1 second | | | |

## NFR2 Accessibility and keyboard

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| `/` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |
| `/cari?q=ktp` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |
| `/cari?q=paspor` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |
| `/layanan` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |
| `/layanan/ktp-elektronik` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |
| `/layanan/akta-kelahiran` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |
| `/layanan/pengaduan` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |
| `/layanan/daftar-sekolah` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | | | |

## NFR3 360 px width

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| `/` at 360 px width | No horizontal scroll and readable text | | | |
| `/cari?q=ktp` at 360 px width | No horizontal scroll and readable text | | | |
| `/cari?q=paspor` at 360 px width | No horizontal scroll and readable text | | | |
| `/layanan` at 360 px width | No horizontal scroll and readable text | | | |
| `/layanan/ktp-elektronik` at 360 px width | No horizontal scroll and readable text | | | |
| `/layanan/akta-kelahiran` at 360 px width | No horizontal scroll and readable text | | | |
| `/layanan/pengaduan` at 360 px width | No horizontal scroll and readable text | | | |
| `/layanan/daftar-sekolah` at 360 px width | No horizontal scroll and readable text | | | |

## Need-word list

Main word and 2 variants per service, taken from `db/seed-data.ts`.

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| Search "ktp" | KTP Elektronik (KTP baru) is the first result | | | |
| Search "e-ktp" | KTP Elektronik (KTP baru) is the first result | | | |
| Search "ektp" | KTP Elektronik (KTP baru) is the first result | | | |
| Search "akta kelahiran" | Akta Kelahiran Anak is the first result | | | |
| Search "akta lahir" | Akta Kelahiran Anak is the first result | | | |
| Search "akte kelahiran" | Akta Kelahiran Anak is the first result | | | |
| Search "pengaduan" | Pengaduan is the first result | | | |
| Search "aduan" | Pengaduan is the first result | | | |
| Search "lapor" | Pengaduan is the first result | | | |
| Search "daftar sekolah" | Daftar Sekolah (SD/SMP) is the first result | | | |
| Search "spmb" | Daftar Sekolah (SD/SMP) is the first result | | | |
| Search "ppdb" | Daftar Sekolah (SD/SMP) is the first result | | | |

## Click test

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| Home to `/layanan/ktp-elektronik` | 2 clicks or fewer | | | |
| Home to `/layanan/akta-kelahiran` | 2 clicks or fewer | | | |
| Home to `/layanan/pengaduan` | 2 clicks or fewer | | | |
| Home to `/layanan/daftar-sekolah` | 2 clicks or fewer | | | |

## Account need

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| `/layanan/ktp-elektronik` | "Perlu akun?" shown with yes or no | | | |
| `/layanan/akta-kelahiran` | "Perlu akun?" shown with yes or no | | | |
| `/layanan/pengaduan` | "Perlu akun?" shown with yes or no | | | |
| `/layanan/daftar-sekolah` | "Perlu akun?" shown with yes or no | | | |
