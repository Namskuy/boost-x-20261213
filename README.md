# Boost X — edisi 20261213

![make.fun competition](https://make.fun/badge/boost-x-daily-20261213-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261213-2000/Namskuy/boost-x-20261213/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261213-2000/Namskuy/boost-x-20261213/reward.svg)

Entry untuk bounty make.fun **Boost X** edisi 20261213
(`boost-x-daily-20261213-2000`, pot $100 untuk top 50):
https://make.fun/bounty/boost-x-daily-20261213-2000

## Postingan

Empat postingan quote dari @zksima, masing-masing meng-quote pool post
@makefunai yang berbeda:

1. https://x.com/zksima/status/2132527838746357964
2. https://x.com/zksima/status/2132528190530961481
3. https://x.com/zksima/status/2132528477974982849
4. https://x.com/zksima/status/2132528757764505736

Alamatnya didaftarkan di `POSTS.json` di root repo. Skor dihitung dari
repost, quote, dan like pada postingan tersebut (2×repost + 2×quote + like).

## Menjalankan

Node 22, standard library saja, tanpa dependensi:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` memvalidasi `POSTS.json` (JSON valid, berisi 1–4 URL status x.com
yang unik) lalu menyalinnya ke direktori output (`MAKEFUN_OUTPUT_DIR`,
fallback `/output`; sumber dari `MAKEFUN_BOT_DIR`, fallback `/bot`).
Exit 0 bila berhasil, exit 1 dengan pesan error bila tidak.
