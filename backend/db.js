const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
dotenv.config();
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: process.env.DB_SSL === 'true' ? {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
    } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function initDB() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        ssl: process.env.DB_SSL === 'true' ? {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: true
        } : undefined
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    await connection.end();

    const usersTable = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role ENUM('admin', 'employee') DEFAULT 'employee'
        );
    `;
    const customersTable = `
        CREATE TABLE IF NOT EXISTS customers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_id VARCHAR(50) UNIQUE NOT NULL,
            name VARCHAR(255) NOT NULL,
            phone VARCHAR(20) NOT NULL,
            district VARCHAR(100),
            taluk VARCHAR(100),
            car_brand VARCHAR(100),
            car_model VARCHAR(100),
            registration_number VARCHAR(50),
            source VARCHAR(100),
            notes TEXT,
            status ENUM('Pending', 'Interested', 'Not Interested', 'Busy', 'Call Later', 'Switched Off', 'Wrong Number', 'No Answer', 'Follow-up Required', 'Converted') DEFAULT 'Pending',
            assigned_to INT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (assigned_to) REFERENCES users(id)
        );
    `;
    
    await pool.query(usersTable);
    await pool.query(customersTable);
    
    // Create default admin user
    const adminEmail = 'admin@aruvixcrm.com';
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [adminEmail]);
    if (rows.length === 0) {
        const hashedPassword = await bcrypt.hash('aruvix@123', 10);
        await pool.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', ['Admin', adminEmail, hashedPassword, 'admin']);
        console.log("Default admin user created");
    }

    console.log("Database initialized");
}

module.exports = { pool, initDB };
