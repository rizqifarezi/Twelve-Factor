# Kalkulator Sederhana — Twelve-Factor App

Aplikasi kalkulator full-stack sederhana (React + TypeScript + Vite di frontend, Node.js + Express di backend) yang menerapkan 3 prinsip **Twelve-Factor App**: **Codebase**, **Dependencies**, dan **Development Configuration**.

## Penerapan 3 Prinsip Twelve-Factor App

1. **Codebase (Prinsip 1)**
   - Seluruh proyek dikelola dalam satu repositori Git pada folder root `calc-12factor/` dengan pemisahan direktori `backend/` dan `frontend/`.
   - File `.gitignore` di root memastikan artefak build (`dist/`), dependensi lokal (`node_modules/`), dan file rahasia/konfigurasi lokal (`.env`, `.env.local`) tidak ikut terlacak ke dalam repositori.

2. **Dependencies (Prinsip 2)**
   - Semua dependensi dideklarasikan secara eksplisit dan terisolasi di masing-masing `package.json` beserta `package-lock.json`:
     - `backend/package.json`: hanya menggunakan `express`, `cors`, dan `dotenv`.
     - `frontend/package.json`: menggunakan `react`, `react-dom`, `vite`, dan `typescript`.

3. **Development Configuration (Prinsip 3)**
   - Konfigurasi lingkungan (`PORT`, `CORS_ORIGIN`, `VITE_API_URL`) dipisahkan dari kode sumber menggunakan file `.env` (dengan template `.env.example` yang disertakan di repositori).
   - Backend membaca konfigurasi melalui `process.env` menggunakan `require('dotenv').config()` di baris pertama `server.js` dengan fallback aman.
   - Frontend membaca URL API melalui `import.meta.env.VITE_API_URL` dengan fallback aman.

## Struktur Folder

```text
calc-12factor/
├── .gitignore
├── README.md
├── backend/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── .env
    ├── .env.example
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── main.tsx
        ├── App.tsx
        └── App.css
```

## Cara Menjalankan Secara Lokal

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm start
```

Server backend akan berjalan pada port sesuai variabel `PORT` di `.env` (default: `http://localhost:5000`).

### 2. Frontend

Buka terminal baru:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Aplikasi frontend akan berjalan pada `http://localhost:5173`.

## Endpoint API

- `GET /api/health` — Mengecek status server, mengembalikan `{ "status": "ok" }`.
- `POST /api/calculate` — Menerima body JSON `{ "a": number, "b": number, "operation": "add" | "subtract" | "multiply" | "divide" }` dan mengembalikan `{ "a": number, "b": number, "operation": string, "result": number }`.
