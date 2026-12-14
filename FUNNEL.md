# FUNNEL — Boost X edisi 20261213

Campaign: `boost-x-daily-20261213-2000`, pot $100, top 50 berbagi hadiah.
Deadline 03:00 WIB 15 Des 2026. Skor tiap postingan = 2×repost + 2×quote + like.

## Entry

Empat postingan quote dari akun @zksima, masing-masing meng-quote satu pool
post @makefunai yang berbeda, berisi teks unik + tag @makefunai + play code
masing-masing. Keempat pool post juga sudah di-like dari @zksima. Postingan
dibuat dengan persetujuan Dani dan sudah live; entry ini hanya menamai
alamatnya di `POSTS.json` — tidak ada posting/like/hapus tambahan.

| # | Postingan kita | Pool post yang di-quote |
|---|----------------|-------------------------|
| 1 | https://x.com/zksima/status/2132527838746357964 | 2130763312912814529 |
| 2 | https://x.com/zksima/status/2132528190530961481 | 2131489503575740727 |
| 3 | https://x.com/zksima/status/2132528477974982849 | 2131609664681083027 |
| 4 | https://x.com/zksima/status/2132528757764505736 | 2130763620006973748 |

## Catatan jujur

- Ini bukan funnel teks: tidak ada kandidat yang dinilai Antigravity
  (0 panggilan) — postingan sudah terposting sebelum repo ini dibangun,
  jadi tidak ada yang bisa dipilih ulang. Yang dibangun di sini hanya repo
  entry yang menamai keempat alamat tersebut persis format starter kit.
- `main.ts` memvalidasi `POSTS.json` (parse JSON, 1–4 URL x.com unik) lalu
  menyalinnya ke direktori output; tidak ada output lain yang dinilai.
- Like pada pool post harus dipertahankan sampai hasil keluar.
