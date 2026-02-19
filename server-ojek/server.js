const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_ojeksiber'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        process.exit(1);
    }
    console.log('✅ Connected to MySQL database: db_ojeksiber');
});

// ========== FORENSIC LOGGING MIDDLEWARE ==========
// ========== HELPER FUNCTION: GET CLIENT IP ==========
function getClientIp(req) {
    let ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || req.socket.remoteAddress || req.connection.socket?.remoteAddress;

    // Handle array of IPs (x-forwarded-for)
    if (typeof ip === 'string' && ip.includes(',')) {
        ip = ip.split(',')[0].trim();
    }

    // Clean up IPv6 mapped IPv4 (e.g. ::ffff:127.0.0.1 -> 127.0.0.1)
    if (ip && ip.includes('::ffff:')) {
        ip = ip.split('::ffff:')[1];
    }

    // Normalize localhost IPv6 (::1 -> 127.0.0.1)
    if (ip === '::1') {
        ip = '127.0.0.1';
    }

    return ip || 'Unknown IP';
}

// ========== FORENSIC LOGGING MIDDLEWARE ==========
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    const ip = getClientIp(req);
    const device = req.headers['user-agent'] || 'Unknown Device';
    const path = req.path;

    console.log(`[FORENSIC LOG] TIME: ${timestamp} | IP: ${ip} | DEVICE: ${device} | PATH: ${path}`);
    next();
});

// ========== API ENDPOINTS ==========

// 1. VULNERABLE LOGIN (SQL Injection)
app.post('/api/login-vulnerable', (req, res) => {
    const { username, password } = req.body;

    // ⚠️ VULNERABLE: String concatenation allows SQL Injection
    const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

    console.log('🔓 [VULNERABLE QUERY]:', query);

    db.query(query, (err, results) => {
        if (err) {
            console.error('❌ Query Error:', err.message);
            return res.status(500).json({
                success: false,
                message: 'Database error',
                error: err.message
            });
        }

        if (results.length > 0) {
            const user = results[0];
            console.log('✅ Login Success (Vulnerable):', user.username);
            res.json({
                success: true,
                message: `Login berhasil! Selamat datang ${user.username}`,
                user: {
                    username: user.username,
                    saldo: user.saldo
                }
            });
        } else {
            res.status(401).json({
                success: false,
                message: 'Username atau password salah'
            });
        }
    });
});

// 2. SECURE LOGIN (Prepared Statements)
app.post('/api/login-secure', (req, res) => {
    const { username, password } = req.body;

    // ✅ SECURE: Prepared statements prevent SQL Injection
    const query = 'SELECT * FROM users WHERE username = ? AND password = ?';

    console.log('🔒 [SECURE QUERY]: Using prepared statements');

    db.query(query, [username, password], (err, results) => {
        if (err) {
            console.error('❌ Query Error:', err.message);
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (results.length > 0) {
            const user = results[0];
            console.log('✅ Login Success (Secure):', user.username);
            res.json({
                success: true,
                message: `Login berhasil! Selamat datang ${user.username}`,
                user: {
                    username: user.username,
                    saldo: user.saldo
                }
            });
        } else {
            res.status(401).json({
                success: false,
                message: 'Username atau password salah'
            });
        }
    });
});

// 3. FAKE GPS DETECTION
app.post('/api/absen-lokasi', (req, res) => {
    const { lat, lng, locationName, isMock } = req.body;

    console.log(`📍 Location received: ${locationName || 'Unknown Location'}`);
    console.log(`   Coordinates: Lat=${lat}, Lng=${lng}, isMock=${isMock}`);

    // Check if Fake GPS is detected
    if (isMock === true) {
        const ip = getClientIp(req);
        const timestamp = new Date().toISOString();

        console.log('🚨 [ALERT] FAKE GPS DETECTED! User trying to spoof location!');
        console.log(`   🕵️‍♂️ PELAKU: IP=${ip} | TIME=${timestamp}`);

        return res.status(403).json({
            success: false,
            message: 'DILARANG MENGGUNAKAN TUYUL (Fake GPS)!',
            forensic: {
                ip: ip,
                timestamp: timestamp
            }
        });
    }

    // Valid location
    console.log('✅ Valid location accepted');
    res.json({
        success: true,
        message: 'Lokasi berhasil dicatat!',
        data: { lat, lng, locationName }
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log('📊 Forensic logging is active');
});
