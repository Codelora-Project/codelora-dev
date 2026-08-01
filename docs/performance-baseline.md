# Baseline performa sebelum dashboard

Tanggal pengukuran: 1 Agustus 2026  
Target: production build lokal, homepage, Lighthouse mobile.

| Metrik | Baseline |
|---|---:|
| Performance score | 87 |
| First Contentful Paint | 1,5 detik |
| Largest Contentful Paint | 3,5 detik |
| Cumulative Layout Shift | 0,003 |
| Total Blocking Time | 80 ms |

Pengukuran ulang setelah dashboard dan pemisahan layout:

| Metrik | Sesudah frontend admin |
|---|---:|
| Performance score | 87 |
| First Contentful Paint | 1,4 detik |
| Largest Contentful Paint | 3,6 detik |
| Cumulative Layout Shift | 0,003 |
| Total Blocking Time | 70 ms |

Skor keseluruhan tetap 87. Variasi LCP sebesar 0,1 detik masih berada dalam variasi run lokal; dashboard tidak menurunkan skor halaman publik.

Target setelah integrasi data publik:

- LCP maksimal 2,5 detik.
- CLS maksimal 0,1.
- INP maksimal 200 ms pada pengukuran lapangan.
- Bundle admin tidak dimuat pada route publik.

Catatan: Lighthouse lokal memiliki variasi antar-run. Bandingkan menggunakan mesin, build mode, dan throttling yang sama.
