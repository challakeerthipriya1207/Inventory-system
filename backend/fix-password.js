const pool = require('./config/db');
const bcrypt = require('bcryptjs');

async function fixPassword() {
    try {
        const passwordToHash = 'password123';
        
        // 1. Generate a real hash using YOUR installed library
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(passwordToHash, salt);

        console.log(" New Secure Hash Generated:", hashedPassword);

        // 2. Update the database directly
        await pool.query('UPDATE users SET password = ? WHERE email = ?', 
            [hashedPassword, 'john@example.com']);

        console.log("✅ Database Updated! User 'john@example.com' password is now 'password123'");
        process.exit();
    } catch (error) {
        console.error("❌ Error:", error);
        process.exit(1);
    }
}

fixPassword();