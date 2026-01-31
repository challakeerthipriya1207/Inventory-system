const pool = require('./config/db');

async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Database Connected Successfully!");
        
        const [rows] = await connection.query('SELECT * FROM products');
        console.log("📦 Products in DB:", rows.length);

        connection.release();
    } catch (error) {
        console.error("❌ Database Connection Failed:", error.message);
    }
}

testConnection();
