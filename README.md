# NARAKARSA

NARAKARSA is a web app with a Next.js frontend and an Express API.

## Menjalankan aplikasi

Pastikan PostgreSQL sudah tersedia. Siapkan `backend/.env` dengan konfigurasi
database dan secret JWT:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
JWT_SECRET="buat-secret-random-minimal-32-karakter"
```

Jangan commit file `.env` atau membagikan secret JWT. Dari folder `backend`,
install dependency, siapkan Prisma, lalu jalankan API:

```sh
npm install
npm run db:generate
npm run dev
```

Pastikan database sudah memiliki schema aplikasi dan role `CUSTOMER` sebelum
mendaftar. Untuk langkah migrasi database, lihat [panduan backend](./backend/README.md).

Buka terminal kedua, masuk ke folder `frontend`, lalu jalankan Next.js:

```sh
npm install
npm run dev
```

## Masuk atau membuat akun

- Buka [http://localhost:3000/login](http://localhost:3000/login) untuk masuk.
- Belum punya akun? Buka [http://localhost:3000/register](http://localhost:3000/register) untuk mendaftar, lalu masuk melalui halaman login.
- Setelah login berhasil, aplikasi mengarahkanmu ke Home (`/`). Sesi disimpan dalam cookie `HttpOnly` selama satu jam.

Untuk konfigurasi dan detail autentikasi lebih lanjut, lihat [panduan frontend](./frontend/README.md).
