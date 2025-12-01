const { Pool } = require("pg");
// .env untuk menyimpad data konfigurasi agar tidak langsung di tuliskan di dalam kode
// daoat disebut juga variabel "global"
const dotenv = require("dotenv");

dotenv.config();

const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,

    ssl: {
        rejectUnauthorized: false,
    },
});

module.exports = pool