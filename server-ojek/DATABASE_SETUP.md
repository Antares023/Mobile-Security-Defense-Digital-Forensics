# Setup Database MySQL untuk OjekSiber

## Cara 1: Menggunakan MySQL Command Line

1. **Buka MySQL Command Line Client**
   - Cari "MySQL Command Line Client" di Start Menu
   - Atau buka CMD dan ketik: `mysql -u root -p`

2. **Masukkan password MySQL** (jika ada, biasanya kosong untuk XAMPP)

3. **Copy-paste query berikut:**

```sql
-- Create Database
CREATE DATABASE IF NOT EXISTS db_ojeksiber;
USE db_ojeksiber;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user'
);

-- Insert Dummy Data
INSERT INTO users (username, password, role) VALUES 
('admin', 'supersecret', 'admin'),
('user1', 'password123', 'user'),
('charlie', 'qwerty', 'user');

-- Verify Data
SELECT * FROM users;
```

4. **Verifikasi** - Anda harus melihat 3 user (admin, user1, charlie)

---

## Cara 2: Menggunakan phpMyAdmin (XAMPP)

1. **Buka XAMPP Control Panel**
2. **Start Apache dan MySQL**
3. **Buka browser**: `http://localhost/phpmyadmin`
4. **Klik tab "SQL"**
5. **Copy-paste query di atas**
6. **Klik "Go"**

---

## Cara 3: Import file schema.sql

```bash
# Di terminal/CMD
cd E:\tugas_android\p15\server-ojek
mysql -u root -p < schema.sql
```

---

## Troubleshooting

### Error: "Database connection failed: connect ECONNREFUSED"

**Penyebab:** MySQL service tidak running

**Solusi:**
- **XAMPP**: Buka XAMPP Control Panel → Start MySQL
- **Standalone MySQL**: Start MySQL service dari Services (Windows)
- Cek apakah MySQL running di port 3306

### Error: "Access denied for user 'root'"

**Solusi:** Update password di `server.js` line 14-15:

```javascript
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',  // ← Ganti dengan password MySQL Anda
  database: 'db_ojeksiber'
});
```

---

## Verifikasi Database Berhasil

Setelah setup, jalankan server:

```bash
cd E:\tugas_android\p15\server-ojek
node server.js
```

**Output yang benar:**
```
✅ Connected to MySQL database: db_ojeksiber
🚀 Server running on http://localhost:3000
📊 Forensic logging is active
```

Jika muncul "✅ Connected to MySQL database", berarti database sudah siap!
