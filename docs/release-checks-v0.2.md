# Release checks v0.2

Site: makassar-service-finder.vercel.app

Fill in Result, Pass/Fail and Date while running each check.

## NFR1 Search speed

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| Search with 50 entries (`npm test`, `__tests__/search-performance.test.ts`, at least 200 queries) | 95% of searches under 1 second | p95 0.18 ms, max 11.7 ms (240 searches, 50 entries) | Pass | 11 Dec 2026 |

## NFR2 Accessibility and keyboard

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| `/` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 100 (mobile), keyboard OK | Pass | 11 Dec 2026 |
| `/cari?q=ktp` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 100 (mobile), keyboard OK | Pass | 11 Dec 2026 |
| `/cari?q=paspor` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 100 (mobile), keyboard OK | Pass | 11 Dec 2026 |
| `/layanan` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 98 (mobile), heading-order audit fails, see Bug MKS-XX, keyboard OK | Pass | 11 Dec 2026 |
| `/layanan/ktp-elektronik` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 100 (mobile), keyboard OK | Pass | 11 Dec 2026 |
| `/layanan/akta-kelahiran` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 100 (mobile), keyboard OK | Pass | 11 Dec 2026 |
| `/layanan/pengaduan` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 100 (mobile), keyboard OK | Pass | 11 Dec 2026 |
| `/layanan/daftar-sekolah` Lighthouse accessibility and keyboard check | Score of at least 90 and all actions work by keyboard | Lighthouse 100 (mobile), keyboard OK | Pass | 11 Dec 2026 |

## NFR3 360 px width

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| `/` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |
| `/cari?q=ktp` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |
| `/cari?q=paspor` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |
| `/layanan` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |
| `/layanan/ktp-elektronik` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |
| `/layanan/akta-kelahiran` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |
| `/layanan/pengaduan` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |
| `/layanan/daftar-sekolah` at 360 px width | No horizontal scroll and readable text | scrollWidth 360, no horizontal scroll, text readable | Pass | 11 Dec 2026 |

## Need-word list

Main word and 2 variants per service, taken from `db/seed-data.ts`.

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| Search "ktp" | KTP Elektronik (KTP baru) is the first result | First result is KTP Elektronik (KTP baru) | Pass | 11 Dec 2026 |
| Search "e-ktp" | KTP Elektronik (KTP baru) is the first result | First result is KTP Elektronik (KTP baru) | Pass | 11 Dec 2026 |
| Search "ektp" | KTP Elektronik (KTP baru) is the first result | First result is KTP Elektronik (KTP baru) | Pass | 11 Dec 2026 |
| Search "akta kelahiran" | Akta Kelahiran Anak is the first result | First result is Akta Kelahiran Anak | Pass | 11 Dec 2026 |
| Search "akta lahir" | Akta Kelahiran Anak is the first result | First result is Akta Kelahiran Anak | Pass | 11 Dec 2026 |
| Search "akte kelahiran" | Akta Kelahiran Anak is the first result | First result is Akta Kelahiran Anak | Pass | 11 Dec 2026 |
| Search "pengaduan" | Pengaduan is the first result | First result is Pengaduan | Pass | 11 Dec 2026 |
| Search "aduan" | Pengaduan is the first result | First result is Pengaduan | Pass | 11 Dec 2026 |
| Search "lapor" | Pengaduan is the first result | First result is Pengaduan | Pass | 11 Dec 2026 |
| Search "daftar sekolah" | Daftar Sekolah (SD/SMP) is the first result | First result is Daftar Sekolah (SD/SMP) | Pass | 11 Dec 2026 |
| Search "spmb" | Daftar Sekolah (SD/SMP) is the first result | First result is Daftar Sekolah (SD/SMP) | Pass | 11 Dec 2026 |
| Search "ppdb" | Daftar Sekolah (SD/SMP) is the first result | First result is Daftar Sekolah (SD/SMP) | Pass | 11 Dec 2026 |

## Click test

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| Home to `/layanan/ktp-elektronik` | 2 clicks or fewer | 2 clicks (home quick button, then the service card) | Pass | 11 Dec 2026 |
| Home to `/layanan/akta-kelahiran` | 2 clicks or fewer | 2 clicks (home quick button, then the service card) | Pass | 11 Dec 2026 |
| Home to `/layanan/pengaduan` | 2 clicks or fewer | 2 clicks (home quick button, then the service card) | Pass | 11 Dec 2026 |
| Home to `/layanan/daftar-sekolah` | 2 clicks or fewer | 2 clicks (home quick button, then the service card) | Pass | 11 Dec 2026 |

## Account need

| Check | Target | Result | Pass/Fail | Date |
| --- | --- | --- | --- | --- |
| `/layanan/ktp-elektronik` | "Perlu akun?" shown with yes or no | Shown with "Tidak perlu akun" | Pass | 11 Dec 2026 |
| `/layanan/akta-kelahiran` | "Perlu akun?" shown with yes or no | Shown with "Ya, perlu akun" | Pass | 11 Dec 2026 |
| `/layanan/pengaduan` | "Perlu akun?" shown with yes or no | Shown with "Ya, perlu akun" | Pass | 11 Dec 2026 |
| `/layanan/daftar-sekolah` | "Perlu akun?" shown with yes or no | Shown with "Ya, perlu akun" | Pass | 11 Dec 2026 |
