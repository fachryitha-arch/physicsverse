# PhysicsVerse

Website multimedia pembelajaran fisika berbasis Next.js.

## Fitur
- Landing page responsif
- Materi fisika
- Simulator Hukum Ohm interaktif
- Area video pembelajaran (ganti URL embed sesuai video pilihan)
- Kuis Hukum Ohm dengan skor otomatis

## Menjalankan di komputer
Pastikan Node.js 20.9 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build untuk memastikan project siap deploy
```bash
npm run build
```

## Upload ke GitHub
Buat repository kosong di GitHub, lalu jalankan dari terminal folder project:

```bash
git init
git add .
git commit -m "Initial PhysicsVerse website"
git branch -M main
git remote add origin https://github.com/USERNAME/physicsverse.git
git push -u origin main
```

Ganti USERNAME dengan username GitHub kamu.

## Deploy ke Vercel
1. Login ke https://vercel.com menggunakan GitHub.
2. Pilih Add New → Project.
3. Import repository `physicsverse`.
4. Framework akan terdeteksi sebagai Next.js.
5. Klik Deploy.

Setelah deployment selesai, Vercel memberikan URL publik.

## Catatan video
Pada `app/page.tsx`, cari iframe dengan URL YouTube contoh dan ganti ID videonya dengan video pembelajaran yang kamu pilih. Format embed:
`https://www.youtube-nocookie.com/embed/VIDEO_ID`
