const mysql = require('mysql2/promise');
require('dotenv').config();

async function initCloudDB() {
    console.log("☁ connecting to:", process.env.DB_HOST); // Debug line

    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
        ssl: { rejectUnauthorized: true }
    });

    console.log("☁ Connected to TiDB Cloud!");

    // 1. Create Users Table
    await connection.query(`
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100),
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(50) DEFAULT 'user'
        );
    `);
    console.log("✅ Users Table Created");

    // 2. Create Products Table
    await connection.query(`
        CREATE TABLE IF NOT EXISTS products (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            stock_quantity INT NOT NULL
        );
    `);
    console.log("✅ Products Table Created");

    // 3. Create Orders Table
    await connection.query(`
        CREATE TABLE IF NOT EXISTS orders (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT,
            total_amount DECIMAL(10, 2),
            status VARCHAR(50) DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );
    `);
    console.log("✅ Orders Table Created");

    // 4. Create Order Items Table
    await connection.query(`
        CREATE TABLE IF NOT EXISTS order_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT,
            product_id INT,
            quantity INT,
            price_at_purchase DECIMAL(10, 2),
            FOREIGN KEY (order_id) REFERENCES orders(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
        );
    `);
    console.log("✅ Order Items Table Created");

    // 5. Seed Data
    // Add Admin (Password: password123)
    await connection.query(`
        INSERT IGNORE INTO users (id, name, email, password, role) 
        VALUES (1, 'John Doe', 'john@example.com', '$2a$10$N.zmdr9k7uOCQb376ye.5.Z6rLoIs5.5.Z6rLoIs5.5.Z6rLoIs5', 'admin');
    `);
    
    // Add Products
    await connection.query(`
        INSERT IGNORE INTO products (id, name, price, stock_quantity) VALUES 
        (1, 'Laptop', 999.99, 10),
        (2, 'Wireless Mouse', 25.50, 50),
        (3, 'Keyboard', 45.00, 30),
        (4, 'Monitor', 150.00, 20),
        (5, 'USB-C Cable', 10.00, 100);
    `);
    console.log("🌱 Seed Data Added!");

    process.exit();
}

initCloudDB().catch(err => console.error("❌ Init Failed:", err));