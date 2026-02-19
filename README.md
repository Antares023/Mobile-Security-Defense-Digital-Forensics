# 🔒 OjekSiber - Security Simulation App
**Digital Forensics Lab - Tugas Praktikum P15**

Aplikasi full-stack untuk pembelajaran keamanan siber dengan demonstrasi SQL Injection dan Fake GPS Detection.

---

## 📁 Struktur Project

```
p15/
├── server-ojek/          # Backend (Node.js + Express + MySQL)
│   ├── server.js         # Main server file
│   ├── package.json      # Dependencies
│   └── schema.sql        # Database schema
│
└── ojek-siber/           # Frontend (Ionic Angular)
    └── src/app/home/     # Main UI
        ├── home.page.html
        ├── home.page.ts
        └── home.page.scss
```

---

## 🚀 Cara Menjalankan Aplikasi

### 1. Setup Database (MySQL)

```bash
# Buka MySQL Command Line atau phpMyAdmin
mysql -u root -p

# Jalankan schema.sql
source E:/tugas_android/p15/server-ojek/schema.sql

# Atau copy-paste query dari schema.sql
```

### 2. Setup & Jalankan Backend

```bash
# Masuk ke folder server
cd E:/tugas_android/p15/server-ojek

# Install dependencies
npm install

# Jalankan server
npm start
```

**Output yang diharapkan:**
```
✅ Connected to MySQL database: db_ojeksiber
🚀 Server running on http://localhost:3000
📊 Forensic logging is active
```

### 3. Jalankan Frontend

```bash
# Buka terminal baru, masuk ke folder frontend
cd E:/tugas_android/p15/ojek-siber

# Install dependencies (jika belum)
npm install

# Jalankan aplikasi
ionic serve
```

Aplikasi akan terbuka di browser: `http://localhost:8100`

---

## 🧪 Cara Testing

### Test 1: SQL Injection

**Vulnerable Endpoint (Tidak Aman):**
1. Username: `admin'` (dengan tanda petik)
2. Password: (kosongkan)
3. Klik **"Login (Tidak Aman)"**
4. ✅ **Berhasil login** karena SQL Injection bypass authentication

**Secure Endpoint (Aman):**
1. Username: `admin'` (dengan tanda petik)
2. Password: (kosongkan)
3. Klik **"Login (Aman)"**
4. ❌ **Gagal login** karena prepared statements mencegah SQL Injection

**Login Normal:**
- Username: `admin` | Password: `rahasia123`
- Username: `driver01` | Password: `driver123`

### Test 2: Fake GPS Detection

**Tanpa Fake GPS:**
1. Toggle **OFF** (Real GPS)
2. Klik **"Kirim Lokasi ke Server"**
3. ✅ **Berhasil** - Lokasi diterima

**Dengan Fake GPS:**
1. Toggle **ON** (Fake GPS)
2. Klik **"Kirim Lokasi ke Server"**
3. ❌ **Ditolak** - Server mendeteksi "DILARANG MENGGUNAKAN TUYUL (Fake GPS)!"

---

## 📊 Forensic Logging

Setiap request akan tercatat di console server dengan format:
```
[FORENSIC LOG] TIME: 2026-02-15T07:30:00.000Z | IP: ::1 | DEVICE: Mozilla/5.0... | PATH: /api/login-vulnerable
```

---

## 🛡️ API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/login-vulnerable` | Login dengan SQL Injection vulnerability |
| POST | `/api/login-secure` | Login aman dengan prepared statements |
| POST | `/api/absen-lokasi` | Deteksi Fake GPS |

---

## 📝 Teknologi yang Digunakan

**Backend:**
- Node.js + Express
- MySQL2
- CORS & Body-Parser

**Frontend:**
- Ionic 8
- Angular (Standalone Components)
- HttpClient
- Toast Notifications

---

## ⚠️ Catatan Penting

1. **Jangan gunakan kode vulnerable di production!**
2. Aplikasi ini hanya untuk pembelajaran Digital Forensics
3. Pastikan MySQL service sudah running
4. Backend harus running sebelum frontend

---

## 👨‍💻 Troubleshooting

**Error: Database connection failed**
- Pastikan MySQL service running
- Cek username/password di `server.js` (default: root tanpa password)
- Pastikan database `db_ojeksiber` sudah dibuat

**Error: CORS**
- Pastikan backend running di port 3000
- Cek `API_URL` di `home.page.ts`

**Error: Cannot find module**
- Jalankan `npm install` di folder server-ojek dan ojek-siber

---

**Dibuat untuk Tugas Digital Forensics - Praktikum P15**
